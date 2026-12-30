import React, { useState } from 'react';
import { Row, Col, Container, Button, Nav } from 'react-bootstrap';
import { LiaBookSolid } from 'react-icons/lia';
import { Helmet } from 'react-helmet-async';
import './Recommendations.css';
import AnimatedCard from '../Department/AnimatedCard';
import { GiOpenBook } from "react-icons/gi";
import atanasijeDjordje from '../../images/atanasijeDjordje.png'

const RECOMMENDATION_ARCHIVE_MONTHS = [
 
  ['januar', 'Јануар'],
  ['februar', 'Фебруар'],
  ['mart', 'Март'],
  ['april', 'Април'],
  ['maj', "Мај"],
   ['jun', "Јун"],
   ['jul', "Јул"],
   ['avgust', 'Август'],
   ['septembar', 'Септембар'],
     ['oktobar', 'Октобар'],
       ['novembar', 'Новембар'],
        ['decembar', 'Децембар']
   
];

const Recommendations =()=>{

  const [activeKey, setActiveKey] = useState('decembar');
  const [activeKeyDeca, setActiveKeyDeca] = useState('decembar');
  const [activeKeyNaucno, setActiveKeyNaucno] = useState('decembar');




    
   
 
    return (

            <><Helmet>
  <title>Препоруке библиотекара – Библиотека Рума</title>
  <meta name="description" content="Препоруке библиотекара Градске библиотеке „Атанасије Стојковић“ у Руми: најчитанија дела за све узрасте." />
  <link rel="canonical" href="https://www.bibliotekaruma.rs/preporuke-bibliotekara" />
  <script type="application/ld+json">
    {`
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Препоруке библиотекара - Библиотека Рума",
      "url": "https://www.bibliotekaruma.rs/preporuke-bibliotekara",
      "description": "Издвојене препоруке библиотекара Градске библиотеке 'Атанасије Стојковић' у Руми. Препоручујемо најзанимљивија и најчитанија дела за све узрасте.",
      "publisher": {
        "@type": "Organization",
        "name": "Градска библиотека 'Атанасије Стојковић'",
        "url": "https://www.bibliotekaruma.rs/#organization",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.bibliotekaruma.rs/logo.webp"
        }
      }
    }
    `}
  </script>
</Helmet>

       
  <section className="contact-hero">

  {/* DEKORATIVNI KRUGOVI */}

  <div className="contact-hero-background">

    <div className="contact-hero-circle circle-one"></div>

    <div className="contact-hero-circle circle-two"></div>

  </div>


  {/* STIKERI */}

  <div className="contact-hero-book contact-book-left">
    <LiaBookSolid />
  </div>

  <div className="contact-hero-book contact-book-right">
    <GiOpenBook />
  </div>


  {/* HERO CONTENT */}

  <Container>

    <div className="contact-hero-content">

      <div className="contact-hero-label">

        <span className="contact-label-line"></span>

        ГРАДСКА БИБЛИОТЕКА „АТАНАСИЈЕ СТОЈКОВИЋ“

      </div>

      <h1>
       Препорука<span> библиотекара</span>
      </h1>

      <p>
      У фонду наше библиотеке налази се велики број књига, а библиотекари су издвојили најзанимљивија и најчитанија дела за све узрасте.                                 
      </p>

    </div>

  </Container>

</section>



  <AnimatedCard className="container mt-5, mb-5">

    <br/>

    <ul className="nav nav-tabs" role="tablist">
      <li className="nav-item">
        <a
          className="nav-link active"
          data-bs-toggle="tab"
          style={{ color: '#3f2c11' }}
          href="#menu3"
        >
          Одељење за одрасле
        </a>
      </li>
      <li className="nav-item">
        <a
          className="nav-link"
          data-bs-toggle="tab"
          style={{ color: '#3f2c11' }}
          href="#menu1"
        >
          Дечије одељење
        </a>
      </li>

      <li className="nav-item">
        <a
          className="nav-link"
          data-bs-toggle="tab"
          style={{ color: '#3f2c11' }}
          href="#menu2"
        >
          Научно одељење
        </a>
      </li>
    </ul>

    <div className="tab-content">

      {/* Дечије одељење */}
      
      <div id="menu1" className="container tab-pane fade">
        <br/>
            <h3 className="container-title" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)' }}>Месечна препорука романа</h3>
             <hr/><br/><Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
    
              <img
                src="https://delfi.rs/_img/artikli/2020/12/zivot_i_avanture_bozic-bate_vv.jpg"
                alt="Живот и авантуре Божић бате"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
                
              />
       
          
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
               
              <strong>Аутор:</strong> Л. Френк Баум<br/>
              <strong>Наслов:</strong> „Живот и авантуре Божић-бате“<br/><br/>
     🎅 Животне авантуре Божић-Бате: Приповест о највећем пријатељу све деце света

Сви знамо Божић-Бату, али да ли знамо како је настала прича о овом необичном пријатељу деце и како је постао један од најпрепознатљивијих празничних јунака?

Иза његовог лика крије се занимљива прича која спаја предања, књижевност и машту. Његово порекло повезује се са Светим Николом, а један од важних тренутака у обликовању његове приче јесте песнички састав америчког професора Клемента Кларка Мура из 1822. године.

Посебно је занимљива веза Божић-Бате са Френком Баумом, чувеним писцем „Чаробњака из Оза“. У својој машти, Баум је створио Долину Смешка, предео испуњен радошћу и спокојем, смештен на самом јужном рубу Земље Оз. Управо ту се, у једној од својих књига, појављује и Божић-Бата!

Иако је рођен као смртник, захваљујући Огртачу Бесмртности, који су му бесмртници поклонили као награду за радост коју доноси деци света, Божић-Бата остао је жив и чио до данашњег дана.

А можда најлепшу поруку ове приче носе речи:

„На целом свету нема ничег лепшег од осмеха срећног детета!“

✨ Откријте необичне животне авантуре јунака који већ генерацијама доноси радост најмлађима и подсетите се да су доброта, даривање и дечја машта најлепши део празничне чаролије.

📖 Потражите књигу на Дечјем одељењу Градске библиотеке „Атанасије Стојковић“ у Руми.

❤️ Јер приче које доносе осмехе никада не застаревају!
           <hr/>
              📖 Препоручује Градска библиотека „Атанасије Стојковић“ Рума.
            </p> 
                 <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D0%B1%D0%B0%D1%83%D0%BC+%D0%BB%D0%B0%D1%98%D0%BC%D0%B0%D0%BD+%D1%84%D1%80%D0%B5%D0%BD%D0%BA"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button> </Col>
        
            
            </Row>

        <Row><br /><hr />
          <Col md={3}>
            <Nav variant="pills" className="flex-column" activeKey={activeKeyDeca} onSelect={(k) => k && setActiveKeyDeca(k)}>
              {RECOMMENDATION_ARCHIVE_MONTHS.map(([key, label]) => (
                <Nav.Item key={key}>
                  <Nav.Link eventKey={key} className="container-text">{label}</Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </Col>
          <Col md={9}>
        
 
            {activeKeyDeca === 'april' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                  <img
                    src="https://jrjmojizdavac.com/wp-content/uploads/2024/10/putokazi-srpskih-velikana-1200x1200-1-600x600.jpg"
                    alt="Путокази српских великана — Ђурђа Покрајац"
                    loading="lazy"
                    width="300"
                    height="450"
                    itemProp="image"
                    referrerPolicy="no-referrer"
                    className="container-image"
                    style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                  />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                  <p className="container-text">
                    <strong>Наша препорука за април — Дечије одељење</strong><br/><br/>
                    <strong>Аутор:</strong> Ђурђа Покрајац<br/>
                    <strong>Наслов:</strong> „Путокази српских великана"<br/><br/>
                    Ова лепа и корисна књига води нас кроз животе 13 величанствених личности које су оставиле неизбрисив траг градећи темеље наше науке и културе.
                    Књига је обогаћена илустрацијама, фотографијама и QR кодовима који откривају нове детаље и приче.
                    Ауторка подстиче младе читаоце да самостално наставе с праћењем путоказа тако што ће посетити најближе музеје, спомен-куће, галерије и библиотеке. Тако читање постаје прави истраживачки подухват, а важна порука на том путу јесте да се успех ствара трудом и вером у себе, о чему сведоче животи и дела наших великана.
                  </p>
                </Col>
              </Row>
            )}
               {activeKeyDeca === 'maj' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
         <img
                src="https://www.malasrpskaprodavnica.com/user/include/etno/images/items/knjiga_knjiga_slucajnosti.jpg"
                alt="Књига случајности — Оса Линд"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                    <p className='container-text'>
     
              <strong>Аутор:</strong> Оса Линд<br/>
              <strong>Наслов:</strong> „Књига случајности"<br/><br/>
              Када дванаестогодишња Хана Деметер пронађе „Књигу случајности“, једна прочитана реченица заувек мења њен свет. Та мистериозна књига писана је само за њу, али Хана тек треба да открије ко ју је написао и због чега. Оно што је до тада деловало као врло компликован живот претвара се у низ узбудљивих авантура, испуњених новим пријатељствима, али и тајнама и опасностима.
              <br/><br/>
              Овај роман намењен је деци узраста од 11 до 15 година, али ће лако освојити и старије читаоце својом маштовитом причом и неизвесношћу.

            </p>
  <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D0%9E%D1%81%D0%B0+%D0%9B%D0%B8%D0%BD%D0%B4"
                        target="_blank"
                        rel="noopener noreferrer"
                    
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
                </Col>

              </Row>
            )}
            


            {activeKeyDeca === 'avgust' && (
             <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
                <img
                src="https://strik.rs/wp-content/uploads/2025/12/jergen-ana-768x1097.png"
                alt="Jergen + Ana = Ljubav"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
          </Col>

          <Col xs={12} md={8} lg={8}>
          <p className='container-text'>
              <strong>Аутор: Вигдис Јурт <br/>Наслов:„Јерген + Ана = љубав“ </strong><br/><br/>  „Јерген + Ана = љубав“ је топла и духовита прича о првој симпатији, лептирићима у стомаку и свим оним питањима која прате прву заљубљеност. Ана је храбра, радознала девојчица која не одустаје лако, а њена авантура ће нас подсетити колико су детињство и прве емоције посебни. Уз мало хумора, пријатељства и неизвесности, ова књига осваја читаоце од прве странице. <br/><br/>Намењена је деци узраста од 9 до 12 година, али ће измамити осмех и одраслима који се радо сећају својих првих симпатија.<br/> <br/>Ако тражите нежну и забавну причу која се чита у једном даху, ово је прави избор.
          </p>
          <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=jurt*"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
          </Col>
        </Row>
            )}
  {activeKeyDeca === 'oktobar' && (
             <Row>
        <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
    
              <img
                src="https://static.kupindoslike.com/%D0%98%D0%BB%D1%83%D1%81%D1%82%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B5-%D0%BF%D1%80%D0%B8%D1%87%D0%B5-%D0%B8%D0%B7-%D0%B3%D1%80%D1%87%D0%BA%D0%B5-%D0%BC%D0%B8%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%98%D0%B5_slika_O_140700189.jpg"
                alt="Митологија"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
                
              />
       
          
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
            
              <strong>Наслов:</strong> „Илустроване приче из грчке митологије“<br/><br/>
          Свет грчке митологије испуњен је храбрим јунацима, страшним чудовиштима, моћним боговима и невероватним пустоловинама. 
              <br/><br/>
            Књига „Илустроване приче из грчке митологије“, у издању Креативног центра, доноси неке од најпознатијих прича из богате ризнице античких митова. У њој нас очекују Тројански коњ, Минотаур, Белерофонт и крилати Пегаз, дванаест Херклових подвига, Персеј и Медуза, као и Одисејеве пустоловине. 
              <br/><br/>
          Посебну вредност овом издању дају раскошне илустрације у боји, које дочаравају необичан свет митских бића и јунака, као и приказ грчких богова и богиња. Узбудљиве приче и прелепо опремљена књига чине ово издање одличним избором за децу која воле авантуре, тајне и фантастичне светове, али и за све оне који тек откривају чаролију грчке митологије.
              <br/><br/>
           
              📖 Препоручује Градска библиотека „Атанасије Стојковић“ Рума.
            </p></Col>

        </Row>
            )}
             {activeKeyDeca === 'decembar' && (
             <Row>
        <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
    
              <img
                src="https://www.knjizare-vulkan.rs/files/thumbs/files/images/slike_proizvoda/thumbs_1200/359722_1200_1200px.jpg.webp"
                alt="Деда Мразов нови посао"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
                
              />
       
          
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
                          <strong>Аутор:</strong>  Микеле Д'Ињацио<br/>
              <strong>Наслов:</strong> „Деда Мразов нови посао“<br/><br/>
          Шта се дешава када Деда Мраз остане без посла? <br/>Суочен са неочекиваним изазовом, он креће у потрагу за новим занимањем, али убрзо открива да није лако пронаћи посао који му одговара.
              <br/><br/>
          Када већ почне да губи наду, сусрет са комшиницом доноси му неочекивано пријатељство и нову прилику.<br/> Ова духовита и маштовита прича подсећа нас да никада није касно за нови почетак и остварење жеља – како сопствених, тако и туђих. Уз ведре и занимљиве илустрације Серђа Оливотија, књига доноси једну лепу причу о пријатељству, истрајности и проналажењу свог места у свету.
<br/><br/>
           
              📖 Препоручује Градска библиотека „Атанасије Стојковић“ Рума.
            </p></Col>

        </Row>
            )}
            {activeKeyDeca === 'novembar' && (
             <Row>
        <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
    
              <img
                src="https://www.knjizare-vulkan.rs/files/images/slike_proizvoda/405029.jpg.webp"
                alt="Мој пријатељ ракун"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
                
              />
       
          
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
              <strong>Аутор: Сара Гали</strong><br/>
              <strong>Наслов:</strong> „Мафин: Мој пријатељ ракун“<br/><br/>
       Шта се догоди када девојчица која сања о мачки за љубимца добије – ракуна? Луси, која се са родитељима доселила из Италије у Њујорк, неочекивано постаје власница несташног Мафина, чије авантуре њен свакодневни живот претварају у низ забавних и непредвидивих ситуација.

<br/>Мафин је сналажљив, радознао и склон невољама, али иза његових несташлука крије се прича о пријатељству, прихватању и међусобном разумевању.
<br/>
<br/>Уз пуно хумора, топлине и прелепих илустрација, ова књига нас подсећа да понекад најлепша пријатељства настају сасвим неочекивано. Топла и духовита прича која ће измамити осмех и малим и великим читаоцима.
<hr/>

              📖 Препоручује Градска библиотека „Атанасије Стојковић“ Рума.
            </p></Col>

        </Row>
            )}

            {activeKeyDeca === 'septembar' && (
             <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
                <img
                src="https://upload.wikimedia.org/wikipedia/sr/d/df/Jasminka_Petrovi%C4%87_-_Leto_kada_sam_nau%C4%8Dila_da_letim.jpg?utm_source=sr.wikipedia.org&utm_campaign=index&utm_content=original"
                alt="Лето када сам научила да летим"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
          </Col>

          <Col xs={12} md={8} lg={8}>
          <p className='container-text'>
              <strong>Аутор:</strong> Јасминка Петровић<br/>
              <strong>Наслов:</strong> „Лето када сам научила да летим“<br/><br/>
              „Лето када сам научила да летим“ је нежан и емотиван роман о одрастању, првој љубави и једном лету које заувек мења живот. У средишту приче је тринаестогодишња Софија, која одлази на море и тамо, кроз нова познанства, дружење и прва осећања, полако улази у свет одраслих.
              <br/><br/>
              Море, лето, слобода, први пољубац и лептирићи у стомаку дочарани су искрено и топло, тако да ће се у причи лако препознати сваки млади читалац који је и сам осетио узбуђење прве симпатије.
              <br/><br/>
              Ипак, иза ове наизглед безбрижне летње приче налази се и много озбиљнија тема. Кроз породичне односе и сећања провлачи се прича о <strong>ратовима деведесетих и поделама које су политика и сукоби унели међу српске и хрватске породице</strong>. Роман показује како наслеђени предрасуди и сукоби одраслих могу да оптерете и животе младих.
              <br/><br/>
              „Лето када сам научила да летим“ је зато истовремено <strong>роман о првој љубави, пријатељству, породичним тајнама и одрастању</strong>, али и прича о томе како млади могу да превазиђу поделе које им намећу одрасли.
              <br/><br/>
              <strong>Топао, духовит и емотиван роман са срећним крајем – за све оне који памте своје прво лето, прву љубав и тренутак када су схватили да више нису деца.</strong>
          </p>
          <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=petrovic,+jasminka*"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
          </Col>
        </Row>
            )}

            {activeKeyDeca === 'jul' && (
             <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
                <img
                src="https://ananas.rs/app2/_next/image?url=https%3A%2F%2Fstatic.ananas.rs%2Fassets%2Fdefault_upload_bucket%2FNasmejani_princ_glavna_slika.jpg&w=1204&q=75"
                alt="Насмејани принц"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              /> 
          </Col>

          <Col xs={12} md={8} lg={8}>
       
          <p className='container-text'>
       
             <strong> Наслов:</strong>„Насмејани принц"<br/><br/>"Насмејани принц" је збирка поучних народних прича из педесет различитих народа света, која најмлађим читаоцима отвара врата различитих култура, обичаја и традиција. Од Аустралије и Кине до многих других крајева света, свака прича доноси мудрост народа из којег потиче, показујући да су доброта, храброст, пријатељство и поштење вредности које повезују људе без обзира на то где живе. Приче су прилагођене савременом читаоцу, задржавајући дух и лепоту народне књижевности.
Богате илустрације употпуњују доживљај читања и подстичу дечју машту, док књига истовремено позива на разговор, истраживање земаља из којих приче потичу и упознавање света на занимљив начин. "Насмејани принц" је одличан избор за породично читање, али и за све малишане који воле приче испуњене авантуром, животном мудрошћу и безвременим поукама.

          </p>
          
          </Col>
        </Row>

            )}
            

            {activeKeyDeca === 'jun' && (
             <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
                <img
                src="https://static.kupindoslike.com/Narodne-price-i-umotvorine-za-decu_slika_O_165034897.jpg"
                alt="Narodne umotvorine"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              /> 
          </Col>

          <Col xs={12} md={8} lg={8}>
       
          <p className='container-text'>
       
              <strong>Наслов:</strong>„Народне приче и умотворине за децу"<br/><br/>„Народне приче и умотворине за децу“ представљају право мало благо српске усмене традиције. У овој богато илустрованој књизи мали читаоци могу да уживају у народним причама, пословицама, загонеткама, разбрајалицама, брзалицама, питалицама и народним веровањима. Кроз занимљиве и маштовите садржаје деца упознају лепоту српског језика, развијају говор, богате речник и подстичу радозналост и логичко размишљање.
Ова књига је одличан избор за заједничко породично читање, али и за самостално истраживање најмлађих читалаца. <br/><br/>Намењена је деци предшколског и млађег школског узраста, као и свима који желе да кроз игру и забаву открију богатство народне књижевности.
          </p>
          
          </Col>
        </Row>

            )}


                {activeKeyDeca === 'mart' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                  <img
                    src="https://www.slglasnik.com/storage/file-manager/products/import/217085/217085_1.jpg"
                    alt="Наслов уместо шешира-Наталија Трновац"
                    loading="lazy"
                    width="300"
                    height="450"
                    itemProp="image"
                    referrerPolicy="no-referrer"
                    className="container-image"
                    style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                  />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                  <p className="container-text">
                    <strong>Наша препорука за март — Дечије одељење</strong><br/><br/>
                    <strong>Аутор:</strong> Наталија Трнавац<br/>
                    <strong>Наслов:</strong> "Наслов уместо шешира"<br/><br/>
                     Ова збирка маштовитих и разиграних прича говори о самим причама, писању и о односу писца и ликова, који овде нису пасивни. Они улазе у текст, разговарају и преговарају са аутором, померајући границе приповедања.
У основи сваке приче уткана је једноставна, али важна порука - потреба да у себи сачувамо искру детињства, слободе и маште, коју често изгубимо одрастањем. Управо због тога, књига се обраћа и одраслима.
Пред вама је дело које се чита, гледа и слуша, али пре свега - ослушкује.
                  </p>
                </Col>
              </Row>
            )}
            {activeKeyDeca === 'februar' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                  <img
                    src="https://delfi.rs/_img/artikli/2015/11/vejte_snegovi_vv.jpg"
                    alt="Вејте снегови — Морин Џонсон, Џон Грин, Лорен Миракл"
                    loading="lazy"
                    width="300"
                    height="450"
                    itemProp="image"
                    referrerPolicy="no-referrer"
                    className="container-image"
                    style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                  />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                  <p className="container-text">
                    <strong>Наша препорука за фебруар — Дечије одељење</strong><br/><br/>
                    <strong>Аутор:</strong> Морин Џонсон, Џон Грин, Лорен Миракл<br/>
                    <strong>Наслов:</strong> "Вејте снегови"<br/><br/>
                     "Вејте снегови" је топла и шармантна књига која говори о младалачкој љубави, случајним сусретима и магији зимских празника.
Кроз три повезане приче, крајње живописни ликови крећу се између главних и споредних улога. На том путу постају свесни својих осећања и признају их себи. Судбине јунака постепено се укрштају и на крају спајају у заједнички ток, обојен празничним расположењем.
Дело пред вама је незаобилазно штиво за све тинејџере, али и за оне који верују да зима уме спојити људе баш онда када делује да је све стало.
                  </p>
                </Col>
              </Row>
            )}        
        {activeKeyDeca === 'januar' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                  <img
                    src="https://delfi.rs/_img/artikli/2016/11/dzepne_price_vv.jpg"
                    alt="Џепне приче — Игор Коларов"
                    loading="lazy"
                    width="300"
                    height="450"
                    itemProp="image"
                    referrerPolicy="no-referrer"
                    className="container-image"
                    style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                  />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                  <p className="container-text">
                    <strong>Наша препорука за јануар— Дечије одељење</strong><br/><br/>
                    <strong>Аутор:</strong> Игор Коларов<br/>
                    <strong>Наслов:</strong>  "Џепне приче"<br/><br/>
                   Аутор ове интерактивне књиге за најмлађе, Игор Коларов, у свакој причи позива читаоца да активно учествује у стварању приче и на тај начин постане њен саставни део. На шаљив начин писац поставља низ занимљивих питања која подстичу размишљање, машту и истраживачки дух деце.
Књига је богато илустрована, што додатно привлачи пажњу млађих читалаца.
"Џепне приче" су савршен избор за децу која воле да откривају свет кроз игру и смех.
                  </p>
                  
                </Col>
                
              </Row>
            )}
            
              
          
          </Col>
          
        </Row>
      </div>

      {/* Научно одељење */}
      <div id="menu2" className="container tab-pane fade">
        <br/>
              <h3 className="container-title" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)' }}>Месечна препорука романа
  

              </h3>
              
        <hr/><br/>
     <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                   
 <img
                src="https://imperativ.rs/__public/upload/2022/12/05/bozic-nikolaj-velimirovic.webp"
                alt="Божић"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                <p className='container-text'>
              <strong>Аутор:</strong> Владика Николај Велимировић<br/>
              <strong>Наслов:</strong> „Божић“<br/><br/>
     
Божић је један од најзначајнијих хришћанских празника, а његов дубљи смисао и духовну поруку открива нам књига „Божић“ владике Николаја Велимировића. Кроз богословска разматрања и надахнуте записе, аутор говори о тајни Христовог рођења, значају вере, љубави и духовног преображаја човека. Ово дело пружа прилику да празник сагледамо не само кроз обичаје и традицију, већ и кроз његову суштинску духовну поруку. Књига за све који желе да празничне дане обогате читањем и дубљим промишљањем о вери и хришћанским вредностима.
            </p>
              <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=velimirovic+nikolaj"
                        target="_blank"
                        rel="noopener noreferrer"
                    
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
                </Col>
              </Row>


        <Row><br /><hr />
          <Col md={3}>
            <Nav variant="pills" className="flex-column" activeKey={activeKeyNaucno} onSelect={(k) => k && setActiveKeyNaucno(k)}>
              {RECOMMENDATION_ARCHIVE_MONTHS.map(([key, label]) => (
                <Nav.Item key={`n-${key}`}>
                  <Nav.Link eventKey={key} className="container-text">{label}</Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </Col>
          
           <Col md={9}>
            {activeKeyNaucno === 'april' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                  <img
                    src="https://delfi.rs/_img/artikli/2022/04/deca_koja_zele_da_izlece_svoje_roditelje_vv.jpg"
                    alt="Деца која желе да излече своје родитеље — Бруно Клавије"
                    loading="lazy"
                    width="300"
                    height="450"
                    itemProp="image"
                    referrerPolicy="no-referrer"
                    className="container-image"
                    style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                  />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                  <p className="container-text">
                    <strong>Наша препорука за април — Научно одељење</strong><br/><br/>
                    <strong>Аутор:</strong> Бруно Клавије<br/>
                    <strong>Наслов:</strong> „Деца која желе да излече своје родитеље"<br/><br/>
                    Бруно Клавије, француски психоаналитичар, у овој књизи на једноставан и разумљив начин приказује колико су деца дубоко повезана са родитељима и како та веза утиче на њихове емоције, понашање и унутрашњи свет.
                    Кроз бројне примере из клиничке праксе, аутор показује како деца често несвесно преузимају улогу спасилаца својих родитеља, настојећи да очувају равнотежу у породици. „Наша деца оболевају покушавајући да нас излече, а пре свега да излече наша породична стабла“, истиче Клавије.
                    Књига је намењена свима који желе свесније да сагледају дечји свет, али и значај наслеђа наших предака.
                  </p>
                </Col>
              </Row>
            )}

            {activeKeyNaucno === 'maj' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                   
 <img
                src="https://static.kupindoslike.com/Bluz-tvoje-duse-Anders-Hansen_slika_O_166544681.jpg"
                alt="Блуз твоје душе — Андерс Хансен"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                <p className='container-text'>
              <strong>Аутор:</strong> Андерс Хансен<br/>
              <strong>Наслов:</strong> „Блуз твоје душе"<br/><br/>
              „Блуз твоје душе" је научнопопуларна књига која на занимљив начин разматра једну велику савремену загонетку — зашто многи људи имају проблема с менталним здрављем, упркос све бољим условима живота. Полазећи од чињенице да смо потомци оних који су преживљавали у много тежим околностима, аутор објашњава како наш мозак и даље функционише по старим обрасцима. Књига нуди биолошки увид у наше ментално и физичко стање, с циљем да боље разумемо сопствене реакције и осећања.
              <br/><br/>
              Интересантно и корисно штиво за све који су спремни да мењају поглед на себе и свет.
            </p>
                </Col>
              </Row>
            )}
          {activeKeyNaucno === 'mart' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                  <img
                    src="https://static.kupindoslike.com/Crna-ovca-Nije-ni-tako-lose-biti-los_slika_O_169012899.jpg"
                    alt="Црна овца — Ричард Стивенс"
                    loading="lazy"
                    width="300"
                    height="450"
                    itemProp="image"
                    referrerPolicy="no-referrer"
                    className="container-image"
                    style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                  />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                  <p className="container-text">
                    <strong>Наша препорука за март — Научно одељење</strong><br/><br/>
                    <strong>Аутор:</strong> Ричард Стивенс<br/>
                    <strong>Наслов: "Црна овца"</strong><br/><br/> Књига професора Стивенса бави се људским понашањима која обично проглашавамо лошима. Аутор сваку тезу темељи на конкретним и често изненађујућим истраживањима, чинећи научне увиде приступачним, живим и провокативним.
Уместо моралисања, Стивенс нуди баланс и поручује да се у свему лошем нађе и понешто добро. Књига се чита лако, као својеврсна авантура, а истовремено неприметно помера наше устаљене ставове.
Пред вама је једно веома необично путовање кроз психолошку науку.
                  </p>
                </Col>
              </Row>
            )}


             {activeKeyNaucno === 'oktobar' && (
            <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
       
              <img
                src="https://delfi.rs/_img/artikli/2021/11/o_porodici_vv.jpg"
                alt="О породици — Владета Јеротић"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
              />
          
          
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
              <strong>Аутор:</strong> Владета Јеротић<br/>
              <strong>Наслов:</strong> „О породици“<br/><br/>
              У књизи „О породици“, истакнути српски психијатар, психотерапеут и писац Владета Јеротић промишља о породици као једној од најстаријих и најсложенијих људских заједница.
              <br/><br/>
              Кроз психолошку, филозофску и хришћанску перспективу, аутор истражује породичне односе, љубав, блискост, нежност и сигурност као темељне човекове потребе. Посебну пажњу посвећује променама породице кроз историју, али и њеном месту у савременом свету.
              <br/><br/>
              У својим разматрањима Јеротић се осврће и на неизвесност будућности, човекову слободу и духовност, истичући значај вере, наде и љубави као трајних животних ослонаца. Подсећа нас да се, упркос свим променама и кризама, човекова потреба за смислом и блискошћу не мења.
              <br/><br/>
              Књига која нас подстиче да боље разумемо себе, своје ближње и значај породице у човековом животу.
              <br/><br/>
              📖 Препоручује Градска библиотека „Атанасије Стојковић“ Рума.
            </p>
            <Button
              variant="secondary"
              href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=jerotic,+vladeta*"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Остала дела Владете Јеротића у фонду библиотеке"
              style={{ marginTop: '0.5rem' }}
            >
              Остала дела овог аутора која поседује наша библиотека
            </Button>
              <div
              style={{
                width: '100%',
                maxWidth: '800px',
                margin: '1.5rem auto',
              }}
            >
              <iframe
                src="https://www.youtube.com/embed/dd5x2w7U0X8"
                title="Утицај вере на породицу — Владета Јеротић"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                style={{
                  width: '80%',
                  aspectRatio: '16 / 9',
                  border: 0,
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  display: 'block',
                }}
              />
            </div>
          </Col>
        </Row>

            )}
               {activeKeyNaucno === 'decembar' && (
            <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
       
              <img
                src="https://static.kupindoslike.com/Luka-Miceta-Despot-Stefan-Lazarevic_slika_O_175196939.jpg"
                alt="Деспот Стефан Лазаревић"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
              />
          
          
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
              <strong>Аутор:</strong> Лука Мичета<br/>
              <strong>Наслов:</strong> „Деспот Стефан Лазаревић - биографија првог Београђанина“<br/><br/>
            На страницама ове биографије оживљава једна од најзначајнијих личности српске средњовековне историје. Лука Мичета представља живот и владавину деспота Стефана Лазаревића, од тешког наслеђа Косовске битке и сложених политичких прилика до изградње снажне српске деспотовине. Кроз причу о његовим војним подвизима, дипломатским вештинама и односима са великим силама тог времена, упознајемо владара који је успео да сачува и ојача српску државу у једном од најизазовнијих периода њене историје. Посебна пажња посвећена је и Стефановој љубави према књижевности и уметности, његовом књижевном стваралаштву и задужбини Манасији. Препоручујемо свима који желе боље да упознају српску историју и личност деспота Стефана Лазаревића.

            </p>
            <Button
              variant="secondary"
              href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D0%9F%D0%B8%D1%82%D0%B5%D1%80+%D0%9E%27%D0%94%D0%BE%D0%BD%D0%B5%D0%BB"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Остала дела Владете Јеротића у фонду библиотеке"
              style={{ marginTop: '0.5rem' }}
            >
              Остала дела овог аутора која поседује наша библиотека
            </Button>
              <div
              style={{
                width: '100%',
                maxWidth: '800px',
                margin: '1.5rem auto',
              }}
            >
          
            </div>
          </Col>
        </Row>

            )}
             {activeKeyNaucno === 'novembar' && (
            <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
       
              <img
                src="https://delfi.rs/_img/artikli/Knjiga/236383/vv/1757422063-image-3.png"
                alt="Модести Блејз"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
              />
          
          
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
              <strong>Аутор:</strong> Питер О'Донел<br/>
              <strong>Наслов:</strong> „Модести Блејз“<br/><br/>
             Модести Блејз, легендарна јунакиња коју је створио британски сценариста Питер О’Донел, већ деценијама осваја љубитеље стрипа широм света. Паметна, храбра, вешта и неустрашива, Модести је јунакиња која се не ослања само на снагу, већ и на интелигенцију и довитљивост. У друштву верног сарадника Вилија Гарвина упушта се у узбудљиве авантуре испуњене опасностима, интригама и неочекиваним обртима. Ово издање доноси сценарио Питера О’Донела и препознатљив, динамичан цртеж Енрикеа Ромера. За све љубитеље класичног авантуристичког стрипа, али и оне који тек желе да упознају једну од његових најпознатијих јунакиња – Модести Блејз је право откриће!
              📖 Препоручује Градска библиотека „Атанасије Стојковић“ Рума.
            </p>
            <Button
              variant="secondary"
              href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D0%9F%D0%B8%D1%82%D0%B5%D1%80+%D0%9E%27%D0%94%D0%BE%D0%BD%D0%B5%D0%BB"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Остала дела Владете Јеротића у фонду библиотеке"
              style={{ marginTop: '0.5rem' }}
            >
              Остала дела овог аутора која поседује наша библиотека
            </Button>
              <div
              style={{
                width: '100%',
                maxWidth: '800px',
                margin: '1.5rem auto',
              }}
            >
          
            </div>
          </Col>
        </Row>

            )}
 
          {activeKeyNaucno === 'jun' && (
            <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
              <img
                src="https://delfi.rs/_img/artikli/2022/02/ovladaj_svojim_emocijama_vv.jpg"
                alt="Овладај својим емоцијама"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
          </Col>

          <Col xs={12} md={8} lg={8}>
            <br/>
            <p className='container-text'>
        
              <strong>Аутор:</strong> Тибо Морис<br/>
              <strong>Наслов:</strong> „Овладај својим емоцијама"<br/><br/>
             Књига „Овладај својим емоцијама“ нуди јасан и практичан водич за разумевање сопствених мисли и осећања. Полази од важне идеје да на нашу срећу не утиче оно што нам се дешава, већ став који заузимамо према животу и ситуацијама кроз које пролазимо.

Кроз књигу ћете научити једноставне и применљиве начине да се изборите са емоцијама, да их разумете и усмерите тако да раде у вашу корист. Аутор вас постепено води ка промени начина размишљања, нудећи јасан приступ „репрограмирању“ ума, уз практичну радну свеску која додатно олакшава примену свега наученог.
    <br/><br/>
„Ум је место за себе и у себи може да претвори пакао у рај, рај у пакао.“ — Џон Милтон
    <br/><br/>
Ово је књига коју препоручујемо свима који желе да боље разумеју себе и направе корак ка унутрашњем миру и стабилности.
              <br/><br/>
           
            </p>
              <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D0%BC%D0%BE%D1%80%D0%B8%D1%81+%D1%82%D0%B8%D0%B1%D0%BE"
                        target="_blank"
                        rel="noopener noreferrer"
                    
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
          </Col>
        </Row>

            )}
            {activeKeyNaucno === 'avgust' && (
            <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
              <img
                src="https://laguna.oozmi-cdn.com/images/06d42ac7-bf7d-43f1-a19e-2cc8bdb49204/Ojacaj-samopouzdanje-w560.avif"
                alt="Ojacaj samopouzdanje"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
          </Col>

          <Col xs={12} md={8} lg={8}>
            <br/>
            <p className='container-text'>
              <strong>Аутор:</strong> Штефани Штал<br/>
              <strong>Наслов:</strong> „Ојачај самопоуздање“<br/><br/>
           Колико често сумњамо у себе више него што бисмо желели? Књига „Ојачај самопоуздање“ Штефани Штал на топао, разумљив и практичан начин показује како настаје несигурност и како можемо да изградимо здравији однос према себи. Кроз бројне примере из свакодневног живота, ауторка помаже да препознамо обрасце који нас спутавају и направимо корак ка већем самоприхватању. Ово није књига која обећава брза решења, већ нуди конкретне смернице за постепене и трајне промене. Подсећа нас да самопоуздање није урођена особина, већ нешто што се стрпљиво гради и негује. Препорука за све који желе да живе мирније, слободније и са више поверења у себе.
    <br/><br/>
„Ум је место за себе и у себи може да претвори пакао у рај, рај у пакао.“ — Џон Милтон
    <br/><br/>
Ово је књига коју препоручујемо свима који желе да боље разумеју себе и направе корак ка унутрашњем миру и стабилности.
              <br/><br/>
            </p>
                  <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=stal,+stefani*"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
          </Col>
        </Row>
            )}
            {activeKeyNaucno === 'septembar' && (
            <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
              <img
                src={atanasijeDjordje}
                alt="Атанасије Стојковић — Ђорђе Арсенић"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
          </Col>

          <Col xs={12} md={8} lg={8}>
            <br/>
            <p className='container-text'>
              <strong>Аутор:</strong>Ђорђе Арсенић<br/>
              <strong>Наслов:</strong> „Атанасије Стојковић“<br/><br/>
              Књига Ђорђа Арсића посвећена је животу и делу једног од најзначајнијих Румљана – Атанасију Стојковићу, научнику, књижевнику, просветитељу и ерудити чије је дело превазишло границе времена у којем је живео.
              <br/><br/>
              Аутор прати његов животни пут од <strong>детињства и порекла у Руми, преко школовања и усавршавања у европским образовним центрима, до научне и књижевне каријере у Русији</strong>. Читалац упознаје Стојковића не само као научника већ и као изузетно образованог човека широких интересовања, који се бавио физиком, филозофијом, књижевношћу и просветитељским радом.
              <br/><br/>
              Посебна пажња посвећена је његовим <strong>делима, титулама и звањима</strong>, као и значају који је имао за развој српске науке и културе. Стојковић је аутор тротомне <em>Фисике</em>, једног од првих свеобухватних дела о физици на српском језику, као и књижевних дела која су обележила почетке модерне српске књижевности. Био је професор и ректор Универзитета у Харкову и члан учених друштава.
              <br/><br/>
              Књига Ђорђа Арсића открива <strong>човека који је из мале Руме стигао до европских и руских научних кругова</strong>, остављајући значајан траг у науци, књижевности и образовању.
              <br/><br/>
              <strong>Занимљива биографија једног од најзначајнијих Румљана – за све читаоце који желе да упознају човека чије име данас носи наша библиотека.</strong>
            </p>
                  <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D0%B0%D1%80%D1%81%D0%B5%D0%BD%D0%B8%D1%9B,+%D1%92%D0%BE%D1%80%D1%92%D0%B5*"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
          </Col>
        </Row>
            )}
               {activeKeyNaucno === 'jul' && (
            <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
              <img
                src="https://static.kupindoslike.com/Savladajte-strah-od-neuspeha_slika_O_169042723.jpg"
                alt="Савладајте страх од неуспеха"
                loading="lazy"
                width="300"
                height="450"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '2rem'
                }}
              />
          </Col>

          <Col xs={12} md={8} lg={8}>
            <br/>
            <p className='container-text'>
        
              <strong>Аутор:</strong> Вилда Хале<br/>
          <strong>Наслов:</strong> „Савладајте страх од неуспеха"<br/><br/>
            "Савладајте страх од неуспеха" Вилде Хале је практичан и охрабрујући приручник који помаже читаоцима да промене однос према грешкама, неуспесима и сумњи у сопствене способности. Полазећи од идеје да је страх од неуспеха једна од највећих препрека личном развоју, ауторка нуди разумљива објашњења и конкретне савете како да препознамо негативне обрасце размишљања, изградимо самопоуздање и научимо да на неуспех гледамо као на прилику за учење, а не као на доказ сопствене недовољне вредности.
  <br/><br/>Писана приступачним и топлим стилом, ова књига охрабрује читаоца да утиша унутрашњег критичара и развије здравији однос према себи и својим циљевима. Намењена је свима који желе да превазиђу страхове, ослободе се осећаја несигурности и стекну више храбрости да прихвате нове изазове. "Савладајте страх од неуспеха" је користан водич за свакога ко жели да изгради отпорност и направи корак ка испуњенијем и самопоузданијем животу.

            </p>
           
          </Col>
        </Row>

            )}

             {activeKeyNaucno === 'januar' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                  <img
                    src="https://delfi.rs/_img/artikli/2016/04/kroz_vasionu_i_vekove_vv.jpg"
                    alt="Милутин Миланковић"
                    loading="lazy"
                    width="300"
                    height="450"
                    itemProp="image"
                    referrerPolicy="no-referrer"
                    className="container-image"
                    style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                  />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                  <p className="container-text">
                    <strong>Наша препорука за март — Научно одељење</strong><br/><br/>
                    <strong>Аутор:</strong> Милутин Миланковић<br/>
                    <strong>Наслов: „Кроз васиону и векове”</strong><br/><br/> Књига „Кроз васиону и векове” није само водич кроз историју астрономије, већ један имагинарни времеплов ка необичним и невероватним световима. Написана је у форми писама драгој пријатељици, што чини да научне теме буду приказане на поетски начин и постану блиске читаоцу.

Путујући кроз васиону и време, покушавајући да одгонетне најдубље тајне космоса, Миланковић заправо трага за одговорима о човеку и његовом месту у свету.
                  </p>
                </Col>
              </Row>
            )}
            
            {activeKeyNaucno === 'februar' && (
              <Row>
                <Col xs={12} sm={12} md={4} lg={4} className="text-center mt-4">
                  <img
                    src="https://delfi.rs/_img/artikli/2021/12/kako_da_zivite_kao_mali_princ_vv.jpg"
                    alt="Како да живите као Мали Принц — Стефан Гарније"
                    loading="lazy"
                    width="300"
                    height="450"
                    itemProp="image"
                    referrerPolicy="no-referrer"
                    className="container-image"
                    style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                  />
                </Col>
                <Col xs={12} sm={12} md={8} lg={8} className="mt-4">
                  <p className="container-text">
                    <strong>Наша препорука за фебруар — Научно одељење</strong><br/><br/>
                    <strong>Аутор:</strong> Стефан Гарније<br/>
                    <strong>Наслов: "Како да живите као Мали Принц"</strong><br/><br/> У овој инспиративној књизи, Стефан Гарније нас враћа свету Малог Принца и подсећа на његову ванвременску мудрост. Полазећи од особина тог чувеног лика, аутор нас позива да поново откријемо своје унутрашње дете и једноставну радост живљења.
Књига нас учи како да променимо поглед на свет и негујемо снове који нас покрећу.
"Када се полази од нуле, све наде су дозвољене", поручује Гарније, подсећајући да срећа почиње у нама самима.
                  </p>
                </Col>
              </Row>
            )}
          </Col>
           
       
        </Row>
      </div>
      
      {/* Одељење за одрасле — месечна препорука и архива */}
      <div id="menu3" className="container tab-pane fade show active">
        <br/>
        <h3 className="container-title" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)' }}>Месечна препорука романа</h3>
       <hr/><br/>
        <Row>
          <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
        
              <img
                src="https://static.kupindoslike.com/Klub-usamljenih_slika_O_169041495.jpg"
                alt="Клуб усамљених"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
              />
            
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
              <strong>Аутор:</strong> Бека Фриман<br/>
              <strong>Наслов:</strong> „Клуб усамљених“<br/><br/>
Четири пријатеља, десет Божића и једна необична традиција која их годинама повезује. <br/>Хана и Фин, који су од колега постали нераздвојни пријатељи, створили су породицу по сопственом избору, а њихов празнични круг временом се ширио новим људима и незаборавним авантурама. <br/><hr/>Међутим, када се појави могућност да се њихови путеви разиђу, пред свима се отвара питање колико промене могу да угрозе оно што су годинама градили. <br/>Да ли одрастање неизбежно значи и растанак? И да ли понекад управо промене доносе оно што нам је најпотребније? Топла и духовита празнична прича о пријатељству, припадању, љубави и породици коју не чине само они са којима делимо презиме, већ и они које сами изаберемо.
            </p>
        
          </Col>
        </Row>
<br/>
            <Row><br/> <hr/>
              <Col md={3}>
                <Nav variant="tabs" className="flex-column" activeKey={activeKey} onSelect={(k) => k && setActiveKey(k)}>
                  {RECOMMENDATION_ARCHIVE_MONTHS.map(([key, label]) => (
                    <Nav.Item key={key}>
                      <Nav.Link eventKey={key} className="container-text">{label}</Nav.Link>
                    </Nav.Item>
                  ))}
                </Nav>
              </Col>
              <Col md={9}>
              
                {activeKey === 'januar' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className=" text-center mt-4">
                      
                        <img 
                          src="https://laguna.oozmi-cdn.com/images/0923df67-82e1-40cd-88c0-eb672f5987d5/Mileva-Ajnstajn-teorija-tuge-w560.avif" 
                          alt="Милева Ајнштајн - теорија туге - корица књиге Славенке Дракулић, препорука библиотекара"
                          title="Милева Ајнштајн - теорија туге - Славенка Дракулић"
                          className="container-image"
                          loading="lazy"
                          width="300"
                          height="450"
                          itemProp="image"
                          referrerPolicy="no-referrer"
                          style={{maxWidth: '105%', height: 'auto', display: 'block', margin: '0 auto'}}
                        />
                      
                    </Col>
                    <Col xs={12} sm={12} md={8} lg={8} xl={8} className="mt-4">
                      <p className="container-text">
                        <strong>Наша препорука - Одељење за одрасле</strong><br/><br/>
                        <strong>Аутор:</strong> Славенка Дракулић<br/>
                        <strong>Наслов:</strong> „Милева Ајнштајн - теорија туге"<br/><br/>
                        Пред вама је потресан роман који приказује портрет Милеве Марић Ајнштајн у годинама након распада брака са Албертом. Ауторка уверљиво приказује Милевину борбу са болешћу, усамљеношћу и теретом одговорности за двојицу синова. Прича је проткана Милевиним унутрашњим монолозима, који откривају оштрину њеног ума, али и дубину туге и разочарања. Ово је роман који говори о жени чији су потенцијали остали у сенци генија, али чија се снага и тиха патња дуго задржавају у читаоцу.
                      </p>
                      <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib/results?q=%D0%B4%D1%80%D0%B0%D0%BA%D1%83%D0%BB%D0%B8%D1%9B%2C%20%D1%81%D0%BB%D0%B0%D0%B2%D0%B5%D0%BD%D0%BA%D0%B0&lib=gbru"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Остала дела Славенке Дракулић коју поседује наша библиотека"
                        style={{marginTop: '0.5rem'}}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
                    </Col>
                  </Row>
                )}
                      {activeKey === 'decembar' && (
                      
                 <Row>
                   <Col xs={12} sm={12} md={4} lg={4} xl={4} className=" text-center mt-4">
                    
                          <img 
                        src="https://delfi.rs/_img/artikli/Knjiga/256885/vv/1792663175-17.png"
                        alt="Ако једне зимске ноћи неки путник - Итало Калвино"
                        loading="lazy"
                        width="300"
                        height="450"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                        style={{maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto', marginTop:'2.5rem'}}
                      />
                      
                    </Col>
                  
<Col xs={12} md={8} lg={8}>
            <p className='container-text'>
              <strong>Аутор:</strong> Итало Калвино<br/>
              <strong>Наслов:</strong> „Ако једне зимске ноћи неки путник“<br/><br/>
          Роман који већ својим насловом позива на читање и савршено се уклапа у зимске дане. <br/>Итало Калвино води читаоца кроз необичну књижевну авантуру у којој се границе између стварности и фикције непрестано померају. Прича почиње као потрага за наставком једног романа, али се претвара у низ нових почетака, различитих прича и неочекиваних сусрета. <br/>Духовито, маштовито и оригинално дело које се поиграва књижевношћу, читаоцем и самим чином читања.
<br/> Калвино нас подсећа да је читање много више од праћења радње – оно је и игра, откривање и препуштање машти. Књига за све који воле књижевне експерименте, необичне приповедачке поступке и приче које остају у мислима и након читања.

           <br/><hr/>
            </p>
            <Button
              variant="secondary"
              href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D0%BA%D0%B0%D0%BB%D0%B2%D0%B8%D0%BD%D0%BE+%D0%B8%D1%82%D0%B0%D0%BB%D0%BE"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Остала дела Карла Увеа Кнаусгора у фонду библиотеке"
              style={{ marginTop: '0.5rem' }}
            >
              Остала дела овог аутора која поседује наша библиотека
            </Button>
          </Col>
</Row>
                  
                )}
                {activeKey === 'novembar' && (
                      
                 <Row>
                   <Col xs={12} sm={12} md={4} lg={4} xl={4} className=" text-center mt-4">
                    
                          <img 
                        src="https://kosmosknjige.rs/assets/img-cache/cdn-variants/s3.kosmosknjige.rs/1842213_5626118.1793775439.w800.q80.webp"
                        alt="Сан Антонио - Муахарем Баздуљ"
                        loading="lazy"
                        width="300"
                        height="450"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                        style={{maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto', marginTop:'2.5rem'}}
                      />
                      
                    </Col>
                  
<Col xs={12} md={8} lg={8}>
            <p className='container-text'>
              <strong>Аутор:</strong> Мухарем Баздуљ<br/>
              <strong>Наслов:</strong> „Сан Антонио“<br/><br/>
            Мухарем Баздуљ у роману „Сан Антонио“ спаја љубавну причу, интригу и промишљање о животним изборима, стварајући роман који се чита лако, али нуди много више од саме радње.   <br/><br/> Пратећи главног јунака на животној прекретници, аутор отвара питања љубави, судбине, случајности и путева којима живот може да нас одведе. Посебно занимљив слој романа чине књижевне референце и дијалог са другим ауторима и њиховим делима, који причи дају додатну дубину и остављају простор за препознавање и тумачење. Баздуљев препознатљив стил, интелектуална игра и суптилан хумор чине ово штиво привлачним и љубитељима динамичне приче и онима који уживају у књижевности која се надовезује на друге књижевне светове. Роман за читаоце који воле да, поред занимљиве приче, откривају и њене скривене слојеве.
           <br/><hr/>
            </p>
            <Button
              variant="secondary"
              href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D0%B1%D0%B0%D0%B7%D0%B4%D1%83%D1%99+%D0%BC%D1%83%D1%85%D0%B0%D1%80%D0%B5%D0%BC"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Остала дела Карла Увеа Кнаусгора у фонду библиотеке"
              style={{ marginTop: '0.5rem' }}
            >
              Остала дела овог аутора која поседује наша библиотека
            </Button>
          </Col>
</Row>
                  
                )}
                 {activeKey === 'februar' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className=" text-center mt-4">
                    
                          <img 
                        src="data:image/jpeg;base64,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" 
                        alt='Lana Bastasic'
                        loading="lazy"
                        width="300"
                        height="450"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                        style={{maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto', marginTop:'2.5rem'}}
                      />
                      
                    </Col>
                 <Col xs={12} md={8} lg={8}>
                    <p className='container-text mt-2'>
                      <strong>Наша препорука - Одељење за одрасле</strong><br/><br/>
                      <strong>Аутор:</strong> Лана Басташић<br/>
                      <strong>Наслов:</strong> „Црвени кофер"<br/><br/>
                      Књига "Црвени кофер" писана је у форми дневника и отвара врата ауторкиног богатог и суптилног унутрашњег света. Настала је 2021. године током Ланиног боравка у Цириху и обогаћена је њеним фотографијама.
Кроз личне записе и рефлексије, читалац се сусреће са размишљањима о животу, љубави и смрти, као и о књижевности и уметности уопште. Присутне су теме дома и неприпадања, али и снажна потреба за лутањем и трагањем за смислом. 
Ово је књига којој ћемо се радо враћати након првог читања.

                    </p>
                       <Button
                      variant="secondary"
                      href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=lana+basta%C5%A1i%C4%87"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Остала дела Лане Басташић које поседује наша библиотека"
                      style={{marginTop: '0.5rem'}}
                    >
                      Остала дела овог аутора којe поседује наша библиотека
                    </Button>
                  </Col>
                  </Row>
                  )}

                {activeKey === 'mart' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className="text-center mt-4">
                      <img
                        src="https://laguna.rs/_img/korice/5249/sova-samuel_bjerk_v.jpg?v=1632469089"
                        alt="Сова — Самуел Бјерк, корица књиге"
                        loading="lazy"
                        width="300"
                        height="450"
                        className="container-image"
                        referrerPolicy="no-referrer"
                        style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                      />
                    </Col>
                    <Col xs={12} sm={12} md={8} lg={8} xl={8} className="mt-4">
                      <p className="container-text">
                        <strong>Наша препорука за март — Одељење за одрасле</strong>
                        <br /><br />
                        <strong>Аутор:</strong> Самуел Бјерк<br />
                        <strong>Наслов:</strong> „Сова"
                        <br /><br />
                        Мрачан и изузетно напет норвешки психолошки трилер.
                        „Сова" је наставак светског бестселера „Анђео у шуми" — нова прича, али са добро познатим ликовима: Холгером Мунком и Мијом Кригер. Овога пута, као уиграни истражитељски тандем, суочавају се са новим, узнемирујућим случајем.
                        Софистицирана радња, снажна психологија ликова и атмосфера која држи пажњу до последње странице чине овај роман правим примером врхунског скандинавског ноара.
                        Књига која се не испушта из руку.
                      </p>
                    
                    </Col>
                  </Row>
                )}

                {activeKey === 'april' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className="text-center mt-4">
                      <a
                        href="https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1351685249i/9458300.jpg"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Отвори слику корице — Дневник Марте Коен"
                      >
                        <img
                          src="https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1351685249i/9458300.jpg"
                          alt="Дневник Марте Коен — Светислав Басара, корица књиге"
                          loading="lazy"
                          width="300"
                          height="450"
                          className="container-image"
                          referrerPolicy="no-referrer"
                          style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                        />
                      </a>
                    </Col>
                    <Col xs={12} sm={12} md={8} lg={8} xl={8} className="mt-4">
                      <p className="container-text">
                        <strong>Наша препорука за април — Одељење за одрасле</strong>
                        <br /><br />
                        <strong>Аутор:</strong> Светислав Басара<br />
                        <strong>Наслов:</strong> „Дневник Марте Коен"
                        <br /><br />
                        Роман „Дневник Марте Коен" Светислав Басара доноси причу о Марти Коен, сложеној и контрадикторној личности која је истовремено приказана као сурова предводница логора за децу на Голом отоку и као дубоко трагична жена која није успела да пронађе испуњење у животу. Њен лик је обележен унутрашњим расцепом и подвојеношћу, што кулминира на самом крају, када се, иако чврсто везана за комунистичку идеологију, обраћа Богу и показује универзалну потребу за вишим смислом.
                        <br /><br />
                        Кроз истрагу новинара који покушава да расветли околности њене смрти, Басара гради сложену мрежу питања о идентитету, истини и одговорности. Њена смрт, која се показује као убиство, на крају добија извесну правду када се открива да је убица један од бивше деце из логора.
                        <br /><br />
                        Роман је испуњен апсурдом, филозофским и историјским слојевима, у којем се појављују разни ликови – од партијских функционера до мистичара – што додатно наглашава распад идеологија и преиспитивање „великих истина". Басара овим делом показује да човек, без обзира на идеолошка уверења, увек остаје у потрази за смислом и вишим бићем.
                      </p>
                      <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=basara+svetislav"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Остала дела Светислава Басара у фонду библиотеке"
                        style={{ marginTop: '0.5rem' }}
                      >
                        Остала дела овог аутора
                      </Button>
                    </Col>
                  </Row>
                )}

                
                  {activeKey === 'maj' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className=" text-center mt-4">
                      <a
              href="https://static.rtv.rs/slike/2025/09/22/nadja-petrovic-meduze-zive-zauvek-geopoetika.jpg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Отвори слику корице — Медузе живе заувек док их не ухвате, Нађа Петровић"
            >
              <img
                src="https://static.rtv.rs/slike/2025/09/22/nadja-petrovic-meduze-zive-zauvek-geopoetika.jpg"
                alt="Корица књиге „Медузе живе заувек док их не ухвате" 
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
              />
            </a>
            <hr/><br/>
            <a
              href="https://www.rtv.rs/sr_ci/vojvodina/novi-sad/nadja-petrovic-meduze-zive-zauvek-dok-ih-ne-uhvate-(audio)_1658495.html"
              target="_blank"
              rel="noopener noreferrer"
              className="container-text d-inline-block mt-3"
              style={{ color: '#3f2c11', textDecoration: 'underline' }}
            >
              Нађа Петровић — прилог РТВ-а (аудио)
            </a>
                    </Col>
                    <Col xs={12} sm={12} md={8} lg={8} xl={8} className="mt-4">
                    <p className='container-text'>
        
              <strong>Аутор:</strong> Нађа Петровић<br/>
              <strong>Наслов:</strong> „Медузе живе заувек док их не ухвате"<br/><br/>
              „Медузе живе заувек", роман Нађе Петровић, доноси аутентичан књижевни глас који истражује слојеве између сна и јаве. Почиње као тинејџерска драма одрастања, али убрзо прераста у узбудљиву интимну исповест.
              <br/><br/>
              Испричан у првом лицу, роман пружа суптилан увид у унутрашњи свет младе јунакиње Саре. То је прича о дубокој крхкости, о страху од смрти, али и страху од живота. Атмосфера је истовремено прожета нежном романтиком и сировом стварношћу одрастања.
              <br/><br/>
              Откријте зашто је овај роман право освежење међу делима савремене књижевности.
            </p>

                      </Col>
                   
                  </Row>
                )}

                {activeKey === 'jun' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className="text-center mt-4">
                      <a
                        href="https://delfi.rs/_img/artikli/2019/11/citac_vv.jpg"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Отвори слику корице — Читач, Бернхард Шлинк"
                      >
                        <img
                          src="https://delfi.rs/_img/artikli/2019/11/citac_vv.jpg"
                      alt="Корица књиге &quot;Читач&quot; — Бернхард Шлинк"
                          loading="lazy"
                          width="380"
                          height="570"
                          itemProp="image"
                          referrerPolicy="no-referrer"
                          style={{
                            width: '100%',
                            maxWidth: 'min(100%, 420px)',
                            height: 'auto',
                            display: 'block',
                            margin: '0 auto',
                            marginTop: '1rem'
                          }}
                        />
                      </a>
                      
                    </Col>
                    <Col xs={12} sm={12} md={8} lg={8} xl={8} className="mt-4">
                      <p className="container-text">
                        <strong>Наша препорука за јун — Одељење за одрасле</strong><br/><br/>
                        <strong>Аутор:</strong> Бернхард Шлинк<br/>
                        <strong>Наслов:</strong> „Читач"<br/><br/>
                       Роман „Читач“ доноси снажну и слојевиту причу о љубави, кривици и суочавању са прошлошћу. У средишту радње налази се необична и емотивно интензивна веза између веома младог младића и знатно старије жене, која оставља трајан траг и обликује његов каснији живот.

 <br/><br/>

Топла препорука свима који желе да прочитају дело које подстиче на размишљање, преиспитивање и оставља снажан утисак.

                        <br/><br/>
                      
                      Ово је уједно и прича о љубави која не познаје правила ни границе, о осећању које не бира ни време ни околности, већ остаје дубоко урезано у сећање.
                      
                       
                  
                      </p>
                      <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=%D1%88%D0%BB%D0%B8%D0%BD%D0%BA+%D0%B1%D0%B5%D1%80%D0%BD%D1%85%D0%B0%D1%80%D0%B4"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Остала дела Бернхарда Шлинка која поседује наша библиотека"
                        style={{ marginTop: '0.5rem' }}
                      >
                        Остала дела овог аутора којe поседује наша библиотека
                      </Button>
                    </Col>
                  </Row>
                )}
                {activeKey === 'avgust' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className="text-center mt-4">
                      <img
                        src="https://delfi.rs/_img/artikli/2023/02/ljudi_koje_srecemo_na_odmoru_vv.jpg"
                        alt="Ljudi koje srecemo na odmoru"
                        loading="lazy"
                        width="380"
                        height="570"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                        style={{
                          width: '100%',
                          maxWidth: 'min(100%, 420px)',
                          height: 'auto',
                          display: 'block',
                          margin: '0 auto',
                          marginTop: '1rem'
                        }}
                      />
                      <div
                        style={{
                          width: '100%',
                          maxWidth: '800px',
                          margin: '1.5rem auto',
                        }}
                      >
                        <iframe
                          src="https://www.youtube.com/embed/19Dyv7Kpmx8"
                          title="Ljudi koje srećemo na odmoru"
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin"
                          style={{
                            width: '100%',
                            aspectRatio: '16 / 9',
                            border: 0,
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            display: 'block',
                          }}
                        />
                      </div>
                    </Col>
                    <Col xs={12} sm={12} md={8} lg={8} xl={8} className="mt-4">
                      <p className='container-text'>
                        <strong>Аутор: Емили Хенри</strong><br/>
                        <strong>Наслов: „Људи које срећемо на одмору“</strong> <br/><br/>
                        Постоје пријатељства која трају годинама, а постоје и она која се неприметно претварају у нешто много дубље. Роман „Људи које срећемо на одмору“ Емили Хенри доноси управо такву причу – духовиту, топлу и емотивну.

Попи и Алекс су потпуне супротности. Она је спонтана, авантуристичког духа и увек у покрету, док је он миран, повучен и најсрећнији код куће. Ипак, једна ствар их годинама повезује: сваког лета заједно одлазе на одмор. Све док се једно путовање не заврши тако да престану да разговарају.

<br/><br/>Две године касније, Попи одлучује да покуша да поправи оно што је изгубљено и предлаже још један заједнички одмор. Пред њима је последња прилика да се суоче са прошлошћу, неизговореним осећањима и питањем да ли је њихово пријатељство одувек било нешто више.

Емили Хенри вешто преплиће хумор, романсу и искрене разговоре о љубави, пријатељству и личном сазревању. Кроз живописне описе путовања и убедљиве ликове, роман подсећа да понекад најважније особе у нашем животу сретнемо онда када то најмање очекујемо. Љубав Попи и Алекса је ванвременска и безусловна – она стрпљиво чека прави тренутак, одолева времену, удаљености и неспоразумима, показујући да су најлепше љубавне приче често оне које најпре израсту из искреног пријатељства.

Ако волите савремене љубавне приче, духовите дијалоге и књиге које буде жељу за путовањима, „Људи које срећемо на одмору“ је роман који ће вас насмејати, дирнути и оставити са осмехом.
                      </p>
                      <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=henri,+emili*"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Остала дела Емили Хенри у фонду библиотеке"
                        style={{ marginTop: '0.5rem' }}
                      >
                        Остала дела овог аутора
                      </Button>
                    </Col>
                  </Row>
                )}
  {activeKey === 'oktobar' && (
                  <Row>
                   <Col xs={12} md={4} lg={4} className="text-center mt-2 mt-md-0">
        
              <img
                src="https://booka.rs/wp-content/uploads/2020/10/U-jesen.jpg"
                alt="У јесен — Карл Уве Кнаусгор"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
              />
            
          </Col>
          <Col xs={12} md={8} lg={8}>
            <p className='container-text'>
              <strong>Аутор:</strong> Карл Уве Кнаусгор<br/>
              <strong>Наслов:</strong> „У јесен“<br/><br/>
              Шта све можемо открити у стварима које свакодневно посматрамо, а ретко о њима размишљамо? У овој несвакидашњој књизи Карл Уве Кнаусгор својој нерођеној ћерки описује свет кроз кратке есеје, лична запажања и размишљања о људима, природи, уметности и свакодневним појавама.
              <br/><br/>BOOKA: У јесен је први од четири тома својеврсне личне енциклопедије, насловљених по годишњим добима, које Карл Уве Кнаусгор пише својој ћерки чије рођење ишчекује. Састављен од кратких есеја, опсервација и мисли о појединим животним стварима и појавама, представља опис света који Кнаусгор предаје ћерки.
             <br/> <br/>Кроз приче о Ван Гогу, људском оку и бројним наизглед обичним стварима, аутор нас подстиче да застанемо, пажљивије посматрамо свет и поново откријемо лепоту у малим стварима.
              <br/><br/>
              „У јесен“ је топла, поетична и помало меланхолична књига, својеврсна ода животу и свету који нас окружује.
              <br/><br/>„Хоћу да ти покажем наш свет, какав је сада“, Кнаусгор пише. „Ти ћеш га видети на свој начин, имаћеш своја искуства и живећеш својим животом, те зато ово пре свега чиним због себе: док ти показујем свет, мило моје, мој живот биће вредан живљења.“<br/><br/>СА САЈТА: BOOKA
              <br/><strong>Препорука библиотекара за све читаоце који воле књиге које се не читају само да би се сазнало нешто ново, већ и да би се научило другачије гледати на свет.</strong>
            </p>
            <Button
              variant="secondary"
              href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=knausgor*"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Остала дела Карла Увеа Кнаусгора у фонду библиотеке"
              style={{ marginTop: '0.5rem' }}
            >
              Остала дела овог аутора која поседује наша библиотека
            </Button>
          </Col>


                  </Row>
                )}

                {activeKey === 'septembar' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className="text-center mt-4">
                      <img
                        src="https://laguna.oozmi-cdn.com/images/4bc8a0fd-7542-477e-9d7f-4242e52f53f9/sluskinjina-prica-margaret-atvud-m-w560.avif"
                        alt="Слушкињина прича — Маргарет Атвуд"
                        loading="lazy"
                        width="380"
                        height="570"
                        itemProp="image"
                        referrerPolicy="no-referrer"
                        style={{
                          width: '100%',
                          maxWidth: 'min(100%, 420px)',
                          height: 'auto',
                          display: 'block',
                          margin: '0 auto',
                          marginTop: '1rem'
                        }}
                      />
                    </Col>
                    <Col xs={12} sm={12} md={8} lg={8} xl={8} className="mt-4">
                      <p className='container-text'>
                        <strong>Аутор:</strong> Маргарет Атвуд<br/>
                        <strong>Наслов:</strong> „Слушкињина прича“<br/><br/>
                        „Слушкињина прича“ Маргарет Атвуд је снажан антиутопијски роман о друштву у којем су женама одузети слобода, идентитет, право избора и, коначно, право да одлучују о сопственом телу. Објављен 1985. године, роман је награђен <strong>Governor General’s Award</strong>, а 1987. године добио је и <strong>прву додељену награду Arthur C. Clarke</strong>.
                        <br/><br/>
                        Радња је смештена у Републику Гилеад, тоталитарно друштво настало у свету у којем је плодност драстично опала. Плодне жене постају <strong>Слушкиње</strong>, чија је једина сврха да рађају децу за моћне породице. У средишту приче је Офред, жена којој је одузето чак и сопствено име и која постаје власништво домаћинства једног од Заповедника.
                        <br/><br/>
                        Посебно је потресно што су жене у овом систему истовремено и <strong>жртве и чувари поретка</strong>. Док једне управљају домаћинством и учествују у одржавању система, другима се одузимају сва права. Слушкиње пролазе кроз понижења, страх и брутално насиље, а деца коју роде одузимају им се одмах по рођењу.
                        <br/><br/>
                        Атвуд не говори само о физичком насиљу већ и о <strong>постепеном губитку слободе</strong>, показујући колико лако оно што је некада било незамисливо може постати део свакодневице.
                        <br/><br/>
                        Иако је сурова и трагична, „Слушкињина прича“ је и прича о <strong>отпору, памћењу и борби за сопствени идентитет</strong>. Управо зато је и данас снажна и актуелна – као упозорење колико је слобода драгоцена и колико је лако може изгубити друштво које престане да је штити.
                        <br/><br/>
                        <strong>Роман који се чита као упозорење, а памти као прича о људској потреби за слободом.</strong>
                      </p>
                      <Button
                        variant="secondary"
                        href="https://plus.cobiss.net/cobiss/sr/sr/search/cobib?lib=gbru&q=atvud,+margaret*"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Остала дела Маргарет Атвуд у фонду библиотеке"
                        style={{ marginTop: '0.5rem' }}
                      >
                        Остала дела овог аутора
                      </Button>
                    </Col>
                  </Row>
                )}
                 {activeKey === 'jul' && (
                  <Row>
                    <Col xs={12} sm={12} md={4} lg={4} xl={4} className="text-center mt-4">
                      <a
              href="https://delfi.rs/_img/artikli/2020/10/urugvajka_vv.jpg"
              target="_blank"
              rel="noopener noreferrer"

            >
              <img
                src="https://delfi.rs/_img/artikli/2020/10/urugvajka_vv.jpg"
              alt="Уругвајка аргентинског писца Педра Мариала"
                loading="lazy"
                width="380"
                height="570"
                itemProp="image"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxWidth: 'min(100%, 420px)',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}
              />
            </a>
                      
                    </Col>
                    <Col xs={12} sm={12} md={8} lg={8} xl={8} className="mt-4">
                      <p className="container-text">
                        <strong>Наша препорука за јун — Одељење за одрасле</strong><br/><br/>
                        <strong>Аутор:</strong> Педро Маирал<br/>
                        <strong>Наслов:</strong> „Уругвајка“<br/><br/>
                    Роман "Уругвајка" аргентинског писца Педра Мариала је роман који наизглед говори о једном кратком путовању, али заправо истражује много дубље теме – кризу средњих година, преиспитивање сопствених избора, љубав, брак, родитељство и потрагу за смислом. Главни јунак, писац Лукас Перејра, одлази у Монтевидео са намером да подигне хонорар и накратко побегне од свакодневице која га све више притиска. Међутим, планови се не одвијају онако како је замислио, па се суочава са сопственим илузијама, страховима и жељама. <br/><br/>
Мариал пише непосредно, духовито и веома уверљиво, стварајући роман који се чита лако, али оставља простор за размишљање. "Уругвајка" је прича о тренуцима када човек поверује да се срећа налази негде другде, да би тек кроз сопствене заблуде почео да открива шта му је заиста важно. Ово је роман који ће привући љубитеље савремене књижевности, а његов ненаметљив тон задржава читаочеву пажњу до самог краја.
 <br/><br/>   
                      </p>
                     
                    </Col>
                  </Row>
                )}

                
              </Col>

                  
            </Row>
            <br/>
      </div>

    </div>
  </AnimatedCard>

         
         
        </>
    );
};

export default Recommendations;



