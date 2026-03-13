import { createContext, useState, useContext } from "react";

export const FavoritosContext = createContext(); 
//createContext é uma função que cria um contexto, ou seja, um objeto que pode ser compartilhado entre componentes sem a necessidade de passar props manualmente em cada nível da árvore de componentes.
FavoritosContext.displayName = "Favoritos";

//como funciona essa função ? 

export default function FavoritosProvider({ children }) {
    const[favorito, setFavorito] = useState([]); 
    return (
        <FavoritosContext.Provider
        value={{favorito, setFavorito}}>
            {children}
        </FavoritosContext.Provider>
    )
}
// o context api é uma forma de compartilhar dados entre componentes sem a necessidade de passar props manualmente em cada nível da árvore de componentes. Ele é útil para compartilhar dados que são considerados "globais" para uma árvore de componentes, como o tema da interface do usuário, o idioma preferido ou, neste caso, a lista de favoritos.
export function useFavoritoContext() {
    const {favorito, setFavorito} = useContext(FavoritosContext);

    function adicionarFavorito(novoFavorito){
        const favoritoRepetido = favorito.some(item=> item.id === novoFavorito.id);

        let novaLista = [...favorito];

        if(!favoritoRepetido){
            novaLista.push(novoFavorito)
            return setFavorito(novaLista);
        }
        novaLista.splice(novaLista.indexOf(novoFavorito), 1 );
        return setFavorito(novaLista);
    }
    return {
        favorito,
        adicionarFavorito
    }
// como essa funcao funciona ? ela recebe um novo favorito,
//  verifica se ele já existe na lista de favoritos usando o método some() 
// para verificar se algum item na lista tem o mesmo id do novo favorito.
//  Se o favorito não for repetido, ele é adicionado à nova lista e a função 
// setFavorito é chamada para atualizar o estado com a nova lista. Se o favorito já existir, 
// ele é removido da lista usando o método splice() e a função setFavorito é chamada novamente para atualizar o estado com a nova lista sem o favorito removido.
}