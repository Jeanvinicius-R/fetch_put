export default function App() {
  const updateUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/user/4720", 
        {
          method : "PUT",
          headers : {"Content-Type":"application/json"},
          body : JSON.stringify ({
              name : "Thompson Dinossauro Rex",
              email: "thomp.rex@gmail.com"
          })
        });

        const data = await response.json();
        console.log("Usuário atualizado!!!", data);

    } catch (error) {
      console.error ("Error: erro na atualização", error)
    }
  };

  return <button onClick = {updateUser}>Atualizar</button>
}


