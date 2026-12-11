
import NavigateButton from "../components/NavigateButton/NavigateButton"
import { useTheme } from "../context/useTheme"
import CadastroProduto from "../components/CadastroProduto/CadastroProduto"
import ListaProdutosAdmin from "../components/ListaProdutosAdmin/ListaProdutosAdmin"
import "./css/Admin.css"

export default function Admin() {
    const { tema } = useTheme()

    return (
        <section id={tema}>
            <NavigateButton path="/" nome="Voltar" />

            <CadastroProduto />
            <hr />
            <ListaProdutosAdmin />
        </section>
    )
}
