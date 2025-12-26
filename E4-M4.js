const obtenerUsuario = (id, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!id) {
      callback('Error: ID de usuario no proporcionado.', null);
      return;
    }
    console.log(`Buscando usuario con ID: ${id}...`);
    const usuario = { id: id, nombre: 'John Doe', email: 'john.doe@example.com' };
    callback(null, usuario);
  }, demora);
};

const obtenerPosts = (userId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!userId) {
      callback('Error: ID de usuario no proporcionado para buscar posts.', null);
      return;
    }
    console.log(`Buscando posts del usuario con ID: ${userId}...`);
    const posts = [
      { id: 101, titulo: 'Mi primer post', contenido: '...' },
      { id: 102, titulo: 'Mi segundo post', contenido: '...' }
    ];
    callback(null, posts);
  }, demora);
};

const obtenerComentarios = (postId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!postId) {
      callback('Error: ID de post no proporcionado para buscar comentarios.', null);
      return;
    }
    console.log(`Buscando comentarios del post con ID: ${postId}...`);
    const comentarios = [
      { id: 1, texto: '¡Excelente post!' },
      { id: 2, texto: 'Muy informativo, gracias.' }
    ];
    callback(null, comentarios);
  }, demora);
};

obtenerUsuario(1, (errorUsuario, usuario) => {
  if (errorUsuario) {
    console.error(errorUsuario);
    return;
  }

  obtenerPosts(usuario.id, (errorPosts, posts) => {
    if (errorPosts) {
      console.error(errorPosts);
      return;
    }

    obtenerComentarios(posts[0].id, (errorComentarios, comentarios) => {
      if (errorComentarios) {
        console.error(errorComentarios);
        return;
      }

      console.log('Comentarios (Callbacks):', comentarios);
    });
  });
});

const obtenerUsuarioPromesa = (id) => {
  return new Promise((resolve, reject) => {
    obtenerUsuario(id, (error, usuario) => {
      if (error) reject(error);
      else resolve(usuario);
    });
  });
};

const obtenerPostsPromesa = (userId) => {
  return new Promise((resolve, reject) => {
    obtenerPosts(userId, (error, posts) => {
      if (error) reject(error);
      else resolve(posts);
    });
  });
};

const obtenerComentariosPromesa = (postId) => {
  return new Promise((resolve, reject) => {
    obtenerComentarios(postId, (error, comentarios) => {
      if (error) reject(error);
      else resolve(comentarios);
    });
  });
};

obtenerUsuarioPromesa(1)
  .then(usuario => {
    return obtenerPostsPromesa(usuario.id);
  })
  .then(posts => {
    return obtenerComentariosPromesa(posts[0].id);
  })
  .then(comentarios => {
    console.log('Comentarios (Promesas):', comentarios);
  })
  .catch(error => {
    console.error('Error en Promesas:', error);
  });


const mostrarPerfilDeUsuario = async () => {
  try {
    const usuario = await obtenerUsuarioPromesa(1);
    const posts = await obtenerPostsPromesa(usuario.id);
    const comentarios = await obtenerComentariosPromesa(posts[0].id);

    console.log('Comentarios (Async/Await):', comentarios);
  } catch (error) {
    console.error('Error en Async/Await:', error);
  }
};

mostrarPerfilDeUsuario();
