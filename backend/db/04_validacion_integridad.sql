-- ============================================================
-- NAYELI SMODA - VALIDACION DE INTEGRIDAD DE DATOS
-- Esquema PostgreSQL existente: monarca
-- Consultas de SOLO LECTURA; no modifican registros.
-- Ejecutar en Supabase SQL Editor.
-- ============================================================

-- 1. Variantes con stock negativo
SELECT id_variante, id_producto, sku, talla, color, stock
FROM monarca.variantes_producto
WHERE stock < 0;

-- 2. Variantes con precio negativo
SELECT id_variante, id_producto, sku, precio
FROM monarca.variantes_producto
WHERE precio < 0;

-- 3. Productos con precio base negativo
SELECT id_producto, nombre, precio_base
FROM monarca.productos
WHERE precio_base < 0;

-- 4. Detalles de pedido con cantidades o importes inválidos
SELECT id_detalle, id_pedido, id_variante, cantidad, precio_unitario, subtotal
FROM monarca.detalles_pedido
WHERE cantidad <= 0 OR precio_unitario < 0 OR subtotal < 0;

-- 5. Pagos con monto negativo
SELECT id_pago, id_pedido, monto, estado
FROM monarca.pagos
WHERE monto < 0;

-- 6. Variantes duplicadas por producto, talla y color
-- La consulta identifica posibles duplicados; no elimina datos.
SELECT id_producto, talla, color, COUNT(*) AS cantidad
FROM monarca.variantes_producto
GROUP BY id_producto, talla, color
HAVING COUNT(*) > 1
ORDER BY id_producto, talla, color;

-- 7. Imágenes sin URL HTTPS
SELECT id_imagen, id_producto, url
FROM monarca.imagenes_producto
WHERE url IS NULL OR url !~* '^https://';
