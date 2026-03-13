import Cabecalho from "components/Cabecalho";
import Rodape from "components/Rodape";
import Banner from "components/Banner";
import Titulo from "components/Titulo";
import Card from "components/Card";
import Videos from '../../json/db.json';
import styles from './inicio.module.css';
import bannerHome from '../../imagens/banner-home.png';



function Inicio () {
    return (
        <>
            <Cabecalho />
            <Banner imagem={bannerHome} />
            <Titulo><h1>Um lugar para seus livros e filmes</h1></Titulo>
            <section className={styles.container}>
                {Videos.map((video) => {
                    return <Card {...video} key={video.id} />
                })}
            </section>
            
            <Rodape />
        </>
    )
}
export default Inicio;

//cada arquivo vai possuir uma rota especifica. 