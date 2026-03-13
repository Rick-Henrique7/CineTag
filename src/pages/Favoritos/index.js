import styles from './Favoritos.module.css'
import Cabecalho from 'components/Cabecalho';
import Rodape from 'components/Rodape';
import Banner from 'components/Banner';
import Titulo from 'components/Titulo';
import Card from 'components/Card';
import bannerFavoritos from './banner-favoritos.png';

const Favoritos = () => {
    return (
        <>  
            <Cabecalho />
            <Banner imagem={bannerFavoritos}></Banner>
            <Titulo><h1>Meus Favoritos</h1></Titulo>
            <section className={styles.container}>
                <Card id='2' titulo='Gato bonifácio' capa='https://thecatapi.com/api/images/get?format=src&type=png'/>
            </section>
            <Rodape />
        </>

    )
}

export default Favoritos;