const SUPABASE_URL = "https://pdftqwfxwafiomkloavf.supabase.co";

const SUPABASE_KEY = "sb_publishable_kKA0X0adD-ncPMJGQ6EcMQ_LekxTi-2";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
supabaseClient
    .from("fotos")
    .select("id")
    .limit(1)
    .then(({ data, error }) => {
        if (error) {
            console.error("Error de conexión:", error.message);
        } else {
            console.log("¡Supabase responde correctamente!", data.length);
        }
    });
    supabaseClient.auth.getSession().then(async ({ data, error }) => {
    if (error) {
        console.error("Error de sesión:", error.message);
    } else if (data.session) {
        console.log("Sesión anónima ya activa");
    } else {
        const { data: resultado, error: errorAuth } =
            await supabaseClient.auth.signInAnonymously();

        if (errorAuth) {
            console.error("Error de acceso anónimo:", errorAuth.message);
        } else {
            console.log("Acceso anónimo activado correctamente");
        }
    }
});