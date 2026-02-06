import pool from "./config.js";

const checkDBConnection = async () => {
  try {
    await pool.query('SELECT 1');
    console.log('✅ Conectado a la base de datos');
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos', error);
    process.exit(1);
  }
}; 

checkDBConnection();

export const agregarPost = async (post) => {
    try {
    const query = "INSERT INTO post (titulo, img, descripcion, likes) values ($1, $2, $3, $4) RETURNING *";
    const values = [post.titulo, post.url, post.descripcion, post.likes || 0];
    const { rows } = await pool.query(query, values);
    return rows;
    } catch (error) {
        console.log('Error al agregar post', error);
    }
};

export const getPosts = async () => {
    try {
    const query = "SELECT * FROM post";
    const { rows } = await pool.query(query);
    return rows;
    } catch (error) {
        console.log('Error al obtener posts', error);
    }
 };

 export const addLike = async (id) => {
    try {
    const query = "UPDATE post SET likes = likes + 1 WHERE id = $1 RETURNING *";
    const values = [id];
    const { rows } = await pool.query(query, values);
    return rows;
    } catch (error) {
        console.log('Error al agregar like', error);
    }
 };

 export const eliminarPost = async (id) => {
    try {
    const query = "DELETE FROM post WHERE id = $1 RETURNING *";
    const values = [id];
    const { rows } = await pool.query(query, values);
    return rows;
    } catch (error) {
        console.log('Error al eliminar post', error);
    }
 }

