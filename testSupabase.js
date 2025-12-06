import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://imhyywfrsmlaodihrcob.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltaHl5d2Zyc21sYW9kaWhyY29iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzNzE2MDEsImV4cCI6MjA3OTk0NzYwMX0.eG_02fmUiKgSTHm1sJHSrD53b2kW80Ko2ywX0NBuM0E'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// === Fonction pour créer un utilisateur test ===
const testSignup = async () => {
const email = 'monemailtest123@gmail.com'; // unique à chaque test
const password = 'Password123';
const username = 'testuser123';

  // 1️⃣ Créer compte Supabase Auth
  const { data: signUpData, error: signUpError } = await supabase.auth.signUp({ email, password });

  if (signUpError) {
    console.log('Erreur signup:', signUpError.message);
    return;
  }

  const userId = signUpData.user?.id;
  if (!userId) {
    console.log('Erreur : utilisateur non créé.');
    return;
  }

  console.log('Utilisateur créé avec ID:', userId);

  // 2️⃣ Ajouter dans profiles
  const { data, error } = await supabase.from('profiles').insert({
    id: userId,
    username,
    email,
  });

  console.log('Insertion profiles:', { data, error });

  // 3️⃣ Lire tous les profils
  const { data: allProfiles, error: fetchError } = await supabase.from('profiles').select('*');
  console.log('Tous les profils:', allProfiles, 'Erreur:', fetchError);
};

// === Exécution ===
testSignup();
