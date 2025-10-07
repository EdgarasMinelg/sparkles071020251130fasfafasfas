import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    const testUsers = [
      { email: 'admin@sparkles.com', password: 'admin123', display_name: 'Admin User', role: 'admin' },
      { email: 'manager@sparkles.com', password: 'manager123', display_name: 'Manager User', role: 'manager' },
      { email: 'operative@sparkles.com', password: 'operative123', display_name: 'Operative User', role: 'operative' },
    ];

    const results = [];

    for (const user of testUsers) {
      const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true,
      });

      if (authError) {
        if (authError.message.includes('already registered')) {
          const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers();
          const existingUser = existingUsers.users.find(u => u.email === user.email);
          
          if (existingUser) {
            const { error: insertError } = await supabaseAdmin
              .from('system_users')
              .upsert({
                id: existingUser.id,
                email: user.email,
                display_name: user.display_name,
                role: user.role,
                is_active: true,
              });

            results.push({
              email: user.email,
              status: insertError ? 'error' : 'existing_user_updated',
              error: insertError?.message
            });
          }
          continue;
        }
        
        results.push({ email: user.email, status: 'error', error: authError.message });
        continue;
      }

      const { error: insertError } = await supabaseAdmin
        .from('system_users')
        .insert({
          id: authData.user.id,
          email: user.email,
          display_name: user.display_name,
          role: user.role,
          is_active: true,
        });

      results.push({
        email: user.email,
        status: insertError ? 'auth_created_system_failed' : 'success',
        error: insertError?.message,
        user_id: authData.user.id
      });
    }

    return new Response(
      JSON.stringify({ success: true, results }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
