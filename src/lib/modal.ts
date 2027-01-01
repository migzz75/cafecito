/** Abre la ventana y, al quitarla, devuelve el foco a donde estaba: React la borra sin cerrarla y el navegador no lo hace solo */
export function abrirModal(d: HTMLDialogElement | null) {
  const antes = document.activeElement;
  d?.showModal();
  return () => { if (antes instanceof HTMLElement && antes.isConnected) antes.focus(); };
}
