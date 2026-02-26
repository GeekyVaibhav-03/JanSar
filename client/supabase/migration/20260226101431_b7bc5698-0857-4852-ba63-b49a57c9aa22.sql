
-- -- Create role enum
-- CREATE TYPE public.app_role AS ENUM ('citizen', 'officer', 'admin');

-- -- Create user_roles table (roles stored separately per security guidelines)
-- CREATE TABLE public.user_roles (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
--   role app_role NOT NULL DEFAULT 'citizen',
--   UNIQUE (user_id, role)
-- );
-- ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- -- Security definer function for role checks
-- CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
-- RETURNS BOOLEAN
-- LANGUAGE sql
-- STABLE
-- SECURITY DEFINER
-- SET search_path = public
-- AS $$
--   SELECT EXISTS (
--     SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
--   )
-- $$;

-- -- Profiles table
-- CREATE TABLE public.profiles (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
--   full_name TEXT NOT NULL DEFAULT '',
--   mobile_number TEXT,
--   email TEXT,
--   aadhaar_number TEXT UNIQUE,
--   created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
--   updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
-- ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- -- Services table
-- CREATE TABLE public.services (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   service_name TEXT NOT NULL,
--   department_name TEXT NOT NULL,
--   description TEXT,
--   estimated_processing_days INT DEFAULT 7,
--   fee_amount DECIMAL(10,2) DEFAULT 0,
--   created_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
-- ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

-- -- Application status enum
-- CREATE TYPE public.application_status AS ENUM ('submitted', 'under_review', 'approved', 'rejected', 'completed');

-- -- Applications table
-- CREATE TABLE public.applications (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
--   service_id UUID REFERENCES public.services(id) NOT NULL,
--   status application_status NOT NULL DEFAULT 'submitted',
--   assigned_officer_id UUID,
--   submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
--   updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
-- ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

-- -- Documents table
-- CREATE TABLE public.documents (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   application_id UUID REFERENCES public.applications(id) ON DELETE CASCADE NOT NULL,
--   document_type TEXT NOT NULL,
--   file_path TEXT NOT NULL,
--   verification_status TEXT DEFAULT 'pending',
--   uploaded_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
-- ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- -- Notifications table
-- CREATE TABLE public.notifications (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
--   message TEXT NOT NULL,
--   is_read BOOLEAN DEFAULT false,
--   created_at TIMESTAMPTZ NOT NULL DEFAULT now()
-- );
-- ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- -- Life events table
-- CREATE TABLE public.life_events (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   event_name TEXT NOT NULL,
--   description TEXT
-- );
-- ALTER TABLE public.life_events ENABLE ROW LEVEL SECURITY;

-- -- Life events to services many-to-many
-- CREATE TABLE public.life_event_services (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   event_id UUID REFERENCES public.life_events(id) ON DELETE CASCADE NOT NULL,
--   service_id UUID REFERENCES public.services(id) ON DELETE CASCADE NOT NULL,
--   UNIQUE(event_id, service_id)
-- );
-- ALTER TABLE public.life_event_services ENABLE ROW LEVEL SECURITY;

-- -- Officers table (additional info for officer users)
-- CREATE TABLE public.officers (
--   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--   user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
--   department_name TEXT NOT NULL,
--   designation TEXT,
--   contact_info TEXT
-- );
-- ALTER TABLE public.officers ENABLE ROW LEVEL SECURITY;

-- -- Timestamp trigger function
-- CREATE OR REPLACE FUNCTION public.update_updated_at_column()
-- RETURNS TRIGGER AS $$
-- BEGIN
--   NEW.updated_at = now();
--   RETURN NEW;
-- END;
-- $$ LANGUAGE plpgsql SET search_path = public;

-- -- Triggers
-- CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
-- CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON public.applications FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- -- Auto-create profile on signup
-- CREATE OR REPLACE FUNCTION public.handle_new_user()
-- RETURNS TRIGGER AS $$
-- BEGIN
--   INSERT INTO public.profiles (user_id, full_name, email)
--   VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''), NEW.email);
--   INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'citizen');
--   RETURN NEW;
-- END;
-- $$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- CREATE TRIGGER on_auth_user_created
--   AFTER INSERT ON auth.users
--   FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- -- RLS Policies

-- -- user_roles: users can read their own roles
-- CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);

-- -- profiles
-- CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
-- CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

-- -- services: publicly readable
-- CREATE POLICY "Anyone can view services" ON public.services FOR SELECT USING (true);
-- CREATE POLICY "Admins can manage services" ON public.services FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- -- applications
-- CREATE POLICY "Users can view own applications" ON public.applications FOR SELECT USING (auth.uid() = user_id);
-- CREATE POLICY "Users can create applications" ON public.applications FOR INSERT WITH CHECK (auth.uid() = user_id);
-- CREATE POLICY "Officers can view assigned applications" ON public.applications FOR SELECT USING (public.has_role(auth.uid(), 'officer'));

-- -- documents
-- CREATE POLICY "Users can view own documents" ON public.documents FOR SELECT USING (
--   EXISTS (SELECT 1 FROM public.applications WHERE id = application_id AND user_id = auth.uid())
-- );
-- CREATE POLICY "Users can upload documents" ON public.documents FOR INSERT WITH CHECK (
--   EXISTS (SELECT 1 FROM public.applications WHERE id = application_id AND user_id = auth.uid())
-- );

-- -- notifications
-- CREATE POLICY "Users can view own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
-- CREATE POLICY "Users can update own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);

-- -- life_events: publicly readable
-- CREATE POLICY "Anyone can view life events" ON public.life_events FOR SELECT USING (true);
-- CREATE POLICY "Anyone can view life event services" ON public.life_event_services FOR SELECT USING (true);

-- -- officers
-- CREATE POLICY "Officers can view own info" ON public.officers FOR SELECT USING (auth.uid() = user_id);

-- -- Indexes for performance
-- CREATE INDEX idx_applications_user_id ON public.applications(user_id);
-- CREATE INDEX idx_applications_service_id ON public.applications(service_id);
-- CREATE INDEX idx_applications_status ON public.applications(status);
-- CREATE INDEX idx_documents_application_id ON public.documents(application_id);
-- CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
-- CREATE INDEX idx_notifications_is_read ON public.notifications(is_read);
-- CREATE INDEX idx_profiles_aadhaar ON public.profiles(aadhaar_number);

-- -- Seed services data
-- INSERT INTO public.services (service_name, department_name, description, estimated_processing_days, fee_amount) VALUES
--   ('Birth Certificate', 'Municipal Corporation', 'Apply for birth certificate registration', 10, 50.00),
--   ('Death Certificate', 'Municipal Corporation', 'Apply for death certificate registration', 7, 50.00),
--   ('Aadhaar Services', 'UIDAI', 'Aadhaar enrollment, update, and correction services', 30, 0.00),
--   ('Samagra ID', 'State Government', 'Samagra family and member ID registration', 5, 0.00),
--   ('Marriage Certificate', 'Municipal Corporation', 'Marriage registration and certificate issuance', 15, 100.00),
--   ('Income Certificate', 'Revenue Department', 'Income certificate for various government schemes', 7, 25.00);

-- -- Seed life events
-- INSERT INTO public.life_events (event_name, description) VALUES
--   ('Child Birth', 'Services related to the birth of a child'),
--   ('Marriage', 'Services related to marriage registration'),
--   ('Death in Family', 'Services related to death registration and succession'),
--   ('Moving to New City', 'Services for address update and relocation');

-- -- Storage bucket for document uploads
-- INSERT INTO storage.buckets (id, name, public) VALUES ('citizen-documents', 'citizen-documents', false);

-- CREATE POLICY "Users can upload own documents" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'citizen-documents' AND auth.uid()::text = (storage.foldername(name))[1]);
-- CREATE POLICY "Users can view own documents" ON storage.objects FOR SELECT USING (bucket_id = 'citizen-documents' AND auth.uid()::text = (storage.foldername(name))[1]);


