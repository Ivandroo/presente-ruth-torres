import imagem1 from "../assets/imagem1.jpeg";
import imagem2 from "../assets/imagem2.jpeg";
import imagem3 from "../assets/imagem3.jpeg";
import imagem4 from "../assets/imagem4.jpeg";
import imagem5 from "../assets/imagem5.jpeg";

import { Sparkles, Smile, Compass, BookOpen, Heart } from "lucide-react";

export default function Menu() {
//   const mensagens = [
//     {
//       de: "Toya Costa",
//       texto:
//         "Feliz aniversário🎊🥳 minha madrinha,que Deus te abençoe e te protege sempre que possas alcançar todos os teus objectivos, amo-te muitooooooo...❤️",
//     },
//     {
//       de: "K7",
//       texto:
//         "Minha querida irmã, na verdade tia, mas a relação que temos é de irmãos, o amor que eu tenho por ti não está escrito, tenho-te como um espelho na minha vida, apesar das discussões, nos desentendimentos, sempre serás esta pessoa maravilhosa que eu amo, a pessoa que eu sempre vou stressar no meu dia-a-dia, amo-te muito meu amor, minha pilha, continues assim com este espírito, continues a ser esta mulher inteligente, e que não gosta de ser dependente de ninguém, amo-te, Ana.❤️",
//     },
//     {
//       de: "Camila Comilona",
//       texto: "Feliz aniversário, Ana!! (emoji de felicitação)❤️",
//     },
//     {
//       de: "Mosquito",
//       texto:
//         "Foste a melhor pessoa que eu conheci em toda a minha vida, palavras me faltam para descrever o quão grato sou por conhecer-te. Desejo tudo de bom em tua vida, muita paz (para eu poder tirar) e saúde acima de tudo... É com grande ânimo que ecrevo este texto para te felicitar pelos 18 anos, pois, a partir de hoje, começa uma nova jornada na tua vida, espero que possamos caminhar juntos e que eu possa fazer fazer parte dos teus próximos 100 aniversários, (100 anos a te irritar? Bem fixe ya). Feliz aniversário, minha leitora favorita!!❤️",
//     },
//     {
//       de: "Lissinha",
//       texto:
//         "Flores soltas ao vento. O amor pesa no peito.O teu sorriso é como o norte; com ele, nunca me perco.O teu amor não só me deu coragem, como também me fez desistir de pular do barco.Toda a angústia agora não passa de um barco naufragado, esquecido nas profundezas do oceano. Quem diria... A amizade é realmente tudo isso. Tudo de que eu precisava. Hoje, não tenho mais medo. Tenho com quem contar, e isso também vale para ti. Serei sempre mais uma a ajudar. E, na imensidão do mundo, saiba que, enquanto eu estiver aqui, sempre terás um lugar para onde voltar. Um lar... Não é isso que a amizade é? Casa, às vezes, é uma pessoa. Saiba que a minha sempre estará à tua espera, de portas abertas para te receber.",
//     },
//   ];

  return (
    <div className="menu-container">
      <div className="menu-content">
        <div className="sobre-content">
          <div className="sobre-content-text">
            <span>
              {" "}
              <Sparkles /> Perfil especial
            </span>
            <h1>Sobre a Aniversariante</h1>
            <p>
              Ruth Marina Dias é uma pessoa verdadeiramente única. Dona de um sorriso contagiante ( um pouco exagerado), uma energia única e um coração empático, tem o dom de despertar o melhor nas pessoas à sua volta. É linda, inteligente, de coração puro (ou quase kk) e, acima de tudo, uma pessoa de uma força admirável. Alguém cuja presença deixa marcas bonitas na vida de quem tem o privilégio de a conhecer.
            </p>
          </div>
          <div className="sobre-content-boxes">
            <div className="sobre-content-box">
              <h2>
                {" "}
                <Smile className="icon" /> Gostos e Preferências
              </h2>
              <p>Livros</p>
              <p>Músicas</p>
              <p>Hambúrguer</p>
              <p>Salgadinhos</p>
              <p>Cachorro quente</p>
              <p>Praia / Mar</p>
              <p>Natureza</p>
              <p>Batatas fritas</p>
              <p>Ouvir música dos cientes</p>
            </div>
            <div className="sobre-content-box">
              <h2>
                {" "}
                <Compass className="icon" /> Sonhos e Metas
              </h2>
              <p>Viajar pelo mundo</p>
              <p>Ter dois filhos e um caxico</p>
              <p>Ser CEO de uma empresa</p>
              <p>Cuidar de pessoas</p>
            </div>
            <div className="sobre-content-box">
              <h2>
                <BookOpen className="icon" /> Artistas e Personagens
              </h2>
              <p>Karen Serena</p>
              <p>Dijo</p>
              <p>Edite</p>
              <p>Gasmara</p>
              <p>Enya</p>
              <p>Lil by</p>
              <p>Kelson</p>
              <p>Aida</p>
              <p>Africano</p>
              <p>Kendrick</p>
              <p>Elmer</p>
              <p>Titi Rosita</p>
            </div>
          </div>
        </div>

        <div className="galeria-content">
          <div className="galeria-content-title">
            <h2>Galeria de fotos</h2>
          </div>
          <div className="galeria-content-boxes">
            <div className="galeria-content-box">
              <img src={imagem1} alt="Foto 1" />
              <p>" Essa miúda é lindaa!..."</p>
            </div>
            <div className="galeria-content-box">
              <img src={imagem2} alt="Foto 2" />
              <p>" Eu não sei se é fanatismo..."</p>
            </div>
            <div className="galeria-content-box">
              <img src={imagem3} alt="Foto 3" />
              <p>" Olhos castanhos, pele escura... "</p>
            </div>
            <div className="galeria-content-box">
              <img src={imagem4} alt="Foto 4" />
              <p>" Para mudar o teu dia, just give me a few seconds..."</p>
            </div>
            <div className="galeria-content-box">
              <img src={imagem5} alt="Foto 5" />
              <p>" Meu pedaço de céu..." </p>
            </div>
          </div>
        </div>
        {/* <div className="mensagens-container">
                    <div className="galeria-content-title">
                        <h2>Mensagens especiais</h2>
                    </div>
                    <div className="mensagens-content">
                        {mensagens.map((index, key) => {
                            return (
                                <div className="mensagens-content-box">
                                    <div key={key} className="mensagens-content-title">
                                        <h2><Heart className='icon'/> De: {index.de} </h2>
                                    </div>
                                    <div className="mensagens-content-text">
                                        <p>{index.texto}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    
                </div> */}
        <div className="frases-content">
          <div className="frases-content-box">
            <div className="frases-content-title">
              <h2>
                {" "}
                <Heart className="icon" /> Dedicatória <Heart />
              </h2>
            </div>
            <div className="frases-content-text">
              <p>
                Eu dedico esse site ao meu hamster preferido.
                Talvez eu não diga isto vezes suficientes. Talvez até tente
                dizê-lo algumas vezes, mas tu tens uma capacidade incrível de
                transformar qualquer momento sério numa sessão de riso. E lá se
                vai a minha coragem. Kkk. <br /><br />
                Mas hoje não tens como escapar. É o
                teu aniversário e, desta vez, vais ter mesmo de me ouvir, nem
                que seja através deste pequeno cantinho que preparei para ti. <br />
                Quero começar por te dizer que valorizo imenso tudo aquilo que
                fazes por mim. Talvez não tenhas bem a noção da importância que
                tens na minha vida, mas és muito mais importante do que
                imaginas. E não quero que isto seja apenas mais uma daquelas
                frases bonitas que se dizem em datas especiais. Quero que saibas
                que é verdade, que penso nisso muitas vezes e que, mesmo quando
                não digo, reparo em muita coisa.
                <br /><br />
                É engraçado pensar que nos
                conhecemos há cinco anos. Cinco anos! E, durante todo esse
                tempo, nunca nos olhámos desta maneira. Quer dizer, eu já te
                achava bué gira e tal, não vou fingir que não. Mas eras só a
                Ruth Agnes, estávamos em fases diferentes das nossas vidas e,
                aparentemente, era assim que as coisas tinham de ser naquela
                altura. <br />
                Até que a vida decidiu dar uma volta interessante à
                nossa história. <br />
                Nos últimos dois meses começámos a aproximar-nos
                de outra maneira. Conversas, momentos, descobertas e aquela
                sensação curiosa de começar a ver de forma diferente alguém que
                já conhecemos há tanto tempo. De repente, deixaste de ser apenas
                alguém que conhecia há cinco anos e passaste a ser alguém que
                queria conhecer cada vez mais.
                <br /><br />
                <strong>E olha onde fomos parar:</strong>
                começámos a namorar precisamente no dia do meu aniversário, onze
                dias antes do teu. Acho que foi uma das poucas vezes em que
                recebi um presente sem precisar de abrir um embrulho. E,
                sinceramente, foi um dos mais bonitos.
                <br /><br />
                Sei que, no início,
                tinhas as tuas inseguranças. Talvez não fosse fácil acreditar
                que eu estava realmente disposto a levar isto a sério. Talvez
                tivesses receio de criar expectativas e acabar por te desiludir.
                Mas quero que percebas uma coisa: não estou aqui por
                curiosidade, por passatempo ou porque simplesmente aconteceu.
                Estou aqui porque gosto de ti, porque te admiro e porque quero
                descobrir até onde podemos chegar juntos.
                <br /><br />
                Quero que as minhas
                atitudes te mostrem aquilo que, às vezes, tenho dificuldade em
                dizer. Quero que te sintas querida, respeitada, valorizada e,
                acima de tudo, segura.
                <br /> Agora, falando um bocadinho sobre a
                pessoa que és… <br />
                Admiro-te muito. E não digo isso apenas porque és
                a minha namorada e agora tenho de te elogiar para manter a paz
                na relação. Kkk.
                <br /><br /> Admiro a tua inteligência, a maneira como
                pensas, a forma como observas o mundo e como encaras a vida.
                Gosto de ouvir as tuas opiniões, de perceber como interpretas
                determinadas situações e até de descobrir as pequenas diferenças
                entre a tua maneira de ver as coisas e a minha. <br /><br /> Há qualquer
                coisa na tua personalidade que me chama particularmente a
                atenção. Às vezes pareces uma mulher com uma experiência de vida
                enorme, com uma maturidade que me faz esquecer a tua idade. Mas
                depois fazes ou dizes alguma coisa e lembro-me imediatamente de
                que ainda só vais fazer 22 anos. Kkk. E gosto disso. Gosto dessa
                mistura entre a mulher inteligente e madura que és e a menina
                divertida que aparece quando menos espero. <br /><br /> E sim, acho-te
                extremamente bonita. Aliás, provavelmente já sabes disso, embora
                suspeite que nunca vais concordar completamente comigo. És
                daquelas pessoas que consigo admirar mesmo nos momentos mais
                simples, sem precisares de fazer absolutamente nada. <br /><br /> Mas há um
                pequeno problema: a tua relação com a comida. <br /> Eu não sei
                exactamente que tipo de acordo fizeste com o teu estômago, mas
                aquilo não é normal. O teu estômago deve ter capacidade para
                sete pessoas, no mínimo. Kkkkk. <br /><br /> E é por isso que o nome Hamster
                te assenta tão bem. Aquelas bochechas enormes, a maneira como
                comes e a capacidade de encontrares sempre espaço para mais
                alguma coisa… És literalmente o meu hamster favorito. Aliás, se
                algum dia desaparecer comida lá em casa, já sabemos onde
                procurar. <br /><br /> Mas sabes o que é engraçado? Até essas pequenas coisas
                me fazem gostar ainda mais de ti. São detalhes que talvez
                pareçam insignificantes, mas que tornam a tua presença especial.
                São essas particularidades que fazem com que sejas tu e não
                outra pessoa qualquer. <br /><br /> E há outra coisa que preciso de
                confessar: muitas vezes quero demonstrar-te muito mais do que
                aquilo que demonstro. <br /> Às vezes olho para ti e tenho vontade de
                dizer tantas coisas. Quero que saibas o quanto te admiro, o
                quanto gosto da tua companhia, o quanto és bonita aos meus olhos
                e o quanto me sinto feliz por estarmos a viver isto. <br /><br /> Parece que
                tenho de marcar uma reunião para conseguir ser romântico contigo
                para não parecer a Disney. Kkk. <br /> Por isso, decidi escrever. Aqui
                não me interrompes, não fazes aquela tua cara de quem está
                prestes a rir e não me deixas com vergonha a meio de uma frase. <br /><br />
                Quero que saibas que não precisas de ser perfeita comigo. Não
                precisas de estar sempre bem, de ter sempre uma resposta, de
                esconder as tuas inseguranças ou de fingir que nada te afecta.
                Quero conhecer-te por inteiro. Quero conhecer os teus dias bons
                e os menos bons, os teus medos, os teus sonhos, as tuas manias e
                até aquelas coisas que ainda não descobriste sobre ti mesma. <br /><br />
                Quero aprender contigo e também quero que possas aprender
                comigo. Quero que possamos crescer sem deixar de ser nós mesmos.
                Que haja espaço para conversas sérias, para discordâncias, para
                brincadeiras sem sentido, para gargalhadas e para aqueles
                momentos em que não precisamos de dizer absolutamente nada. <br /><br /> Não
                sei tudo aquilo que o futuro nos reserva, mas sei que gosto do
                que estamos a construir. E quero cuidar disso. <br /> Hoje completas 22
                anos. Uma idade bonita, uma nova fase e tantos caminhos ainda
                por descobrir. Desejo que este novo ciclo te traga oportunidades
                incríveis, que consigas realizar os teus sonhos, que tenhas
                saúde, tranquilidade e motivos suficientes para sorrir. Que
                nunca te falte coragem para lutar pelo que queres e que nunca te
                esqueças do valor que tens. <br /><br /> Quero ver-te conquistar as tuas
                coisas, alcançar os teus objectivos e tornar-te cada vez mais a
                mulher que desejas ser. E quero ter a oportunidade de estar por
                perto, não apenas nos momentos em que tudo corre bem, mas também
                quando precisares de alguém que te lembre de que és capaz. <br /> E, já
                agora, espero que neste novo ano de vida consigas desenvolver
                alguma capacidade de controlar esse apetite. Não estou a pedir
                milagres, apenas alguma consideração pelo orçamento alimentar.Kkkkk.
                <br /> Mas, acima de todas as brincadeiras, quero agradecer-te. <br /><br />
                Obrigado por estes últimos meses, pela aproximação, pela
                confiança, pelos momentos que já partilhámos e por me permitires
                descobrir-te desta maneira. Obrigado por seres essa pessoa que,
                sem precisar de fazer grandes coisas, consegue tornar os meus
                dias diferentes. <br /><br /> Talvez cinco anos tenham sido necessários para
                chegarmos a este ponto. Talvez simplesmente não fosse a altura
                certa antes. Não sei. Mas gosto de pensar que, independentemente
                do tempo que demorámos, acabámos por nos encontrar de uma
                maneira que nenhum de nós estava à espera. <br /> E, se há algo que
                quero que retires desta carta, é isto: <br /> <strong>Tu és importante. Muito
                importante.</strong> <br /> <br />Não apenas pela forma como me tratas, pelo que fazes por mim ou pelos momentos bonitos que partilhamos. És importante
                pela pessoa que és, pela tua essência, pela tua inteligência,
                pela tua personalidade e por tudo aquilo que te torna única. <br />
                Nunca quero que duvides de que és admirada, desejada, respeitada
                e amada. <br /> E, se algum dia tiveres dúvidas, volta aqui. Mesmo que
                seja só para rever as fotografias horríveis que escolhi de
                propósito para este site. Kkkkk. Cada uma delas está aqui porque
                faz parte de ti, e eu gosto até das versões tuas que tu própria
                tentas esconder. <br /><br /><br /> Feliz 22.º aniversário, meu amor! ❤️ <br /> Que a vida seja generosa contigo, que os teus sonhos encontrem caminhos para se tornarem realidade e que nunca percas essa maneira tão
                tua de ver o mundo. <br /> E que eu tenha a sorte de continuar a
                conhecer-te, a admirar-te, a fazer-te rir, a cuidar de ti e,
                claro, a assistir de perto aos teus ataques ao frigorífico. <br /><br />
                Gosto muito de ti, meu hamster. <br /> Mais do que costumo conseguir
                dizer quando estás à minha frente. <br /><br /> <span>Com amor, do teu idiota
                preferido. ❤️</span>{" "}
              </p>
            </div>
            {/* <div className="frases-content-buttons">
                            <button className="frases-content-button">
                                <ArrowLeft />
                            </button>
                            <button className="frases-content-button">
                                <ArrowRight />
                            </button>
                        </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}
