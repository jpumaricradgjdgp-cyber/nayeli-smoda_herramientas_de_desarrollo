/**
 * Devuelve la ruta pública de una imagen del sitio.
 * Todas las imágenes viven en public/img, así la tienda no depende de archivos
 * alojados en otro repositorio.
 */
export function asset(path: string): string {
  const encoded = path.split('/').map(encodeURIComponent).join('/');
  return '/img/' + encoded;
}
