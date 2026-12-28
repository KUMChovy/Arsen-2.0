import { add } from "@arsen/core";

export default function App() {
  return (
    <main>
      <h1>Arsen 2.0</h1>
      <p>Panel de administración en preparación.</p>
      <p>Paquete compartido: {add(2, 3)}</p>
    </main>
  );
}
