--Agregar posts
INSERT INTO post (titulo, img, descripcion, likes) VALUES 
('Post 1', 'https://placehold.co/600x400', 'Descripción del post 1', 0),

--Seleccionar todos los posts
SELECT * FROM post;

--Agregar like a un post
UPDATE post SET likes = likes + 1 WHERE id = 1;

--Eliminar un post
DELETE FROM post WHERE id = 1;