import { User, Camera, Music, GamepadIcon, BookOpen, VideoIcon } from "lucide-react";
import fotoPerfil from "./img/foto.jpg"; // ✅ Importamos la imagen

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm">
        <nav className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-slate-800">Mi Sitio web</h1>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Sección de presentación */}
        <section className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-48 h-48 rounded-full overflow-hidden shadow-xl ring-4 ring-blue-100">
                <img
                  src={fotoPerfil} // ✅ Usamos la imagen importada
                  alt="Foto de perfil"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-3 shadow-lg">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-4xl font-bold text-slate-800 mb-4">
                ¡Hola! Soy Cuauhtemoc
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-4">
                Soy una persona apasionada por el aprendizaje continuo y la
                creatividad. Me encanta explorar nuevas tecnologías y encontrar
                formas innovadoras de resolver problemas. 
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Creo que el trabajo en equipo es muy importante para el desarrollo de proyectos ya sean grandes o chicos ademas de convivir con las personas que te rodean.
              </p>
            </div>
          </div>
        </section>

        {/* Sección de pasatiempos */}
        <section>
          <h3 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            Mis Pasatiempos
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Música */}
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-br from-purple-400 to-pink-500 p-8 flex justify-center">
                <GamepadIcon className="w-20 h-20 text-white" />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-slate-800 mb-4">Videojuegos</h4>
                <p className="text-slate-600 leading-relaxed mb-4">
                  los videojuegoa me gustan muchisimo ultimamente me gusta mucho el genero de los metroidvania como "Nine souls" y "Hollow Knight" por su basta exploracion y secretos.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Me encanta ver streams y videos de gameplays de mis juegos favoritos ademas de videojuegos indie.
                </p>
              </div>
            </article>

            {/* Lectura */}
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-8 flex justify-center">
                <VideoIcon className="w-20 h-20 text-white" />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-slate-800 mb-4">Peliculas</h4>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Me gusta ver peliculas de accion y comedia por que son muy entretenidas y son un alivio al estres cotidiano del dia a dia ademas de que tambien me gusta ver peliculas animadas.
                </p>
                
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center">
          <p className="text-slate-600">
            © 2025 Mi Portafolio Personal. Hecho con pasión y dedicación.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
