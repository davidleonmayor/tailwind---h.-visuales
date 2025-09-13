import ButtonSwitch from "../components/ButtonSwitch";
import Header from "../components/Header";
import ListaConFiltrado from "../components/ListaConFiltrado";
import Pricing from "../components/Pricing";

export default function MainLayout() {
  return (
    <>
      <Header />
      <div className="bg-gray-100 min-h-screen py-10">
        <main className="mx-auto max-w-3xl space-y-10">
          {/* Ejercicio 1 */}
          <section id="perfil" className="h-auto">
            <h2 className="text-3xl font-bold text-center mb-6">
              Ejercicio 1: ButtonSwitch
            </h2>
            <div className="flex items-center justify-center">
              <ButtonSwitch />
            </div>
          </section>

          {/* Ejercicio 2 */}
          <section id="lista" className="h-auto">
            <h2 className="text-3xl font-bold text-center mb-6">
              Ejercicio 2: Lista con Filtrado
            </h2>
            <ListaConFiltrado />
          </section>

          {/* Ejercicio 3 */}
          <section id="lista" className="h-auto">
            <h2 className="text-3xl font-bold text-center mb-6">
              Pricing card
            </h2>
            <Pricing />
          </section>
        </main>
      </div>
    </>
  );
}
