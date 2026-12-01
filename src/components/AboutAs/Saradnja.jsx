import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FaAward, FaBookOpen, FaHandshake } from "react-icons/fa";
import { GiBookshelf, GiOpenBook } from "react-icons/gi";

import AnimatedImage from "../Department/AnimatedImage";
import ImageModal from "../ImageModal";

import saradnja1 from "../../images/saradnja1.webp";
import saradnja2 from "../../images/saradnja2.webp";
import saradnja3 from "../../images/saradnja3.webp";
import zaduzbinari1 from "../../images/zaduzbinari1.jpg";
import zaduzbinari2 from "../../images/zaduzbinari2.jpg";
import maticaPetak from "../../images/maticaPetak.jpg";

import "./Project.css";
import "./Saradnja.css";

const Saradnja = () => {
  const pageTitle = "Сарадња – Библиотека Рума";
  const pageDescription =
    "Сарадња Градске библиотеке „Атанасије Стојковић“ у Руми са Матицом српском: програми, промоције књига и захвалница за 2025. годину.";
  const canonicalUrl = "https://www.bibliotekaruma.rs/saradnja-biblioteke";

  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState({
    src: "",
    alt: "",
    title: "",
  });

  const openImage = (src, alt, title) => {
    setSelectedImage({ src, alt, title });
    setShowImageModal(true);
  };

  const closeImage = () => {
    setShowImageModal(false);
    setSelectedImage({ src: "", alt: "", title: "" });
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Сарадња са Матицом српском",
            url: canonicalUrl,
            inLanguage: "sr-Cyrl",
            description: pageDescription,
            isPartOf: {
              "@type": "WebSite",
              name: "Градска библиотека „Атанасије Стојковић“ Рума",
              url: "https://www.bibliotekaruma.rs/",
            },
          })}
        </script>
      </Helmet>

      <section className="projects-hero">
        <div className="projects-hero-decoration projects-decoration-left">
          <FaHandshake />
        </div>
        <div className="projects-hero-decoration projects-decoration-right">
          <GiOpenBook />
        </div>

        <Container>
          <div className="projects-hero-content">
            <div className="projects-hero-label">
              <span></span>
              О БИБЛИОТЕЦИ
              <span></span>
            </div>

            <h1>
              Сарадња
              <br />
              <em>са Матицом српском</em>
            </h1>

            <p>
              Заједнички програми, промоције књига и предавања Градске
              библиотеке „Атанасије Стојковић“ и Матице српске.
            </p>
          </div>
        </Container>
      </section>

      <Container className="projects-page">
        <section className="projects-intro">
          <div className="projects-eyebrow">
            <span></span>
            МАТИЦА СРПСКА
          </div>

          <h2>
            Култура која се гради
            <br />
            <em>заједничким радом.</em>
          </h2>

          <p>
            Градска библиотека „Атанасије Стојковић“ у Руми сарађује са
            Матицом српском на програмима који румској публици приближавају
            књижевност, историју и културно наслеђе. Сарадња обухвата циклус
            предавања и промоција књига, као и заједничка обележавања
            значајних јубилеја.
          </p>
        </section>

        <section className="projects-feature">
          <Row className="align-items-center g-5">
            <Col lg={5}>
              <div className="projects-image-wrapper">
                <AnimatedImage
                  src={saradnja1}
                  alt="Захвалница Матице српске Градској библиотеци у Руми за 2025. годину"
                  className="saradnja-portrait"
                  noContainerClass
                  onClick={() =>
                    openImage(
                      saradnja1,
                      "Захвалница Матице српске",
                      "Захвалница за сарадњу у 2025. години"
                    )
                  }
                />
              </div>
            </Col>

            <Col lg={7}>
              <div className="projects-feature-content">
                <div className="projects-number">01</div>

                <div className="projects-eyebrow">
                  <span></span>
                  ЗАХВАЛНИЦА
                </div>

                <h2>
                  Признање за сарадњу
                  <em> у 2025. години.</em>
                </h2>

                <p>
                  Година 2025. завршена је на најлепши могући начин, а сам
                  крај године обележио је најсјајнији тренутак наше сарадње
                  са Матицом српском, која нам је доделила захвалницу за
                  сарадњу, помоћ и подршку током протекле године.
                </p>

                <p>
                  Награда, коју је у име библиотеке примио директор Дамир
                  Васиљевић Тоскић, још једном потврђује значајну улогу наше
                  библиотеке у културном и просветном животу заједнице.
                </p>

                <div className="projects-highlight">
                  <FaAward />
                  <div>
                    <strong>25. ДЕЦЕМБАР 2025.</strong>
                    <span>
                      Захвалницу су потписали председник Матице српске
                      проф. др Драган Станић и генерални секретар др Милан
                      Мицић.
                    </span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </section>

        <section className="projects-section">
          <div className="projects-gallery saradnja-pair">
            <div className="projects-gallery-item">
              <AnimatedImage
                src={saradnja2}
                alt="Уручење захвалнице Матице српске представницима библиотеке и Општине Рума"
                className="projects-gallery-image saradnja-photo"
                noContainerClass
                onClick={() =>
                  openImage(
                    saradnja2,
                    "Уручење захвалнице",
                    "Уручење захвалнице Матице српске"
                  )
                }
              />
            </div>
            <div className="projects-gallery-item">
              <AnimatedImage
                src={saradnja3}
                alt="Свечаност у Матици српској"
                className="projects-gallery-image saradnja-photo"
                noContainerClass
                onClick={() =>
                  openImage(
                    saradnja3,
                    "Свечаност у Матици српској",
                    "Свечаност у Матици српској"
                  )
                }
              />
            </div>
          </div>
        </section>

        <section className="projects-section">
          <div className="projects-section-heading">
            <div className="projects-number">02</div>
            <div>
              <div className="projects-eyebrow">
                <span></span>
                ЦИКЛУС ПРОГРАМА
              </div>
              <h2>
                Предавања и
                <br />
                <em>промоције књига</em>
              </h2>
            </div>
          </div>

          <div className="projects-text-block">
            <p>
              У оквиру сарадње Матице српске и Градске библиотеке „Атанасије
              Стојковић“ у Руми реализује се циклус предавања и промоција
              књига.
            </p>
          </div>

          <Row className="align-items-center g-5 saradnja-block">
            <Col lg={6}>
              <div className="projects-feature-content">
                <div className="projects-eyebrow">
                  <span></span>
                  ПРОМОЦИЈА КЊИГЕ
                </div>

                <h2>
                  Уздарје пчелињем јату:
                  <em> задужбинари Матице српске</em>
                </h2>

                <p>
                  Промоција књиге „Уздарје пчелињем јату: задужбинари Матице
                  српске“ ауторке Јелене Веселинов први је програм у овом
                  циклусу.
                </p>
              </div>
            </Col>

            <Col lg={6}>
              <div className="projects-gallery saradnja-pair">
                <div className="projects-gallery-item">
                  <AnimatedImage
                    src={zaduzbinari1}
                    alt="Књига Уздарје пчелињем јату Јелене Веселинов"
                    className="projects-gallery-image saradnja-photo"
                    noContainerClass
                    onClick={() =>
                      openImage(
                        zaduzbinari1,
                        "Књига Уздарје пчелињем јату",
                        "Уздарје пчелињем јату"
                      )
                    }
                  />
                </div>
                <div className="projects-gallery-item">
                  <AnimatedImage
                    src={zaduzbinari2}
                    alt="Промоција књиге Уздарје пчелињем јату у Градској библиотеци у Руми"
                    className="projects-gallery-image saradnja-photo"
                    noContainerClass
                    onClick={() =>
                      openImage(
                        zaduzbinari2,
                        "Промоција књиге Уздарје пчелињем јату",
                        "Промоција књиге"
                      )
                    }
                  />
                </div>
              </div>
            </Col>
          </Row>
        </section>

        <section className="projects-feature">
          <Row className="align-items-center g-5">
            <Col lg={5}>
              <div className="projects-image-wrapper">
                <AnimatedImage
                  src={maticaPetak}
                  alt="Плакат представљања зборника Хајдуци у српској историји и памћењу"
                  className="saradnja-portrait"
                  noContainerClass
                  onClick={() =>
                    openImage(
                      maticaPetak,
                      "Хајдуци у српској историји и памћењу",
                      "Представљање зборника радова"
                    )
                  }
                />
              </div>
            </Col>

            <Col lg={7}>
              <div className="projects-feature-content">
                <div className="projects-number">03</div>

                <div className="projects-eyebrow">
                  <span></span>
                  ПРЕДСТАВЉАЊЕ ЗБОРНИКА
                </div>

                <h2>
                  Хајдуци у српској
                  <em> историји и памћењу</em>
                </h2>

                <p>
                  Представљање тематског зборника радова „Хајдуци у српској
                  историји и памћењу“. У програму учествују др Милан Мицић,
                  др Ференц Немет, мср Миливој Бајшански и мср Вељко Максић.
                </p>

                <p>
                  Програм се одржава у петак, 6. новембра 2026. године, у 18
                  часова, у Градској библиотеци „Атанасије Стојковић“, Главна
                  114, Рума. Реализује се у оквиру сарадње са Матицом српском.
                </p>

                <div className="projects-highlight">
                  <FaBookOpen />
                  <div>
                    <strong>ПЕТАК, 6. НОВЕМБАР 2026.</strong>
                    <span>У 18 часова, Главна 114, Рума.</span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </section>

        <section className="projects-section projects-section-alt">
          <div className="projects-feature-content">
            <div className="projects-number">04</div>

            <div className="projects-eyebrow">
              <span></span>
              ЈУБИЛЕЈ 2023.
            </div>

            <h2>
              Дани Атанасија Стојковића
              <em> и протокол о сарадњи</em>
            </h2>

            <p>
              Градска библиотека обележила је 2023. године јубилеј поводом
              250 година од рођења Атанасија Стојковића. Од 15. до 20.
              септембра, у сарадњи са Матицом српском и Завичајним музејом
              Рума, организован је низ програма посвећених животу и делу
              знаменитог Румљанина.
            </p>

            <p>
              Током манифестације званично је потписан протокол о сарадњи
              Матице српске и Општине Рума о унапређењу квалитета књижевног,
              уметничког и образовног рада. У библиотеци је потом одржан
              округли сто „Стваралачки портрет Атанасија Стојковића“.
            </p>

            <p>
              <a
                className="saradnja-link"
                href="https://www.youtube.com/watch?v=pnPgdfMg38w&t=747s"
                target="_blank"
                rel="noopener noreferrer"
              >
                Дани Матице српске – Омаж Атанасију Стојковићу
              </a>
            </p>

            <p>
              <Link className="saradnja-link" to="/manifestacije-biblioteka-ruma">
                Програми манифестације на страници Манифестације
              </Link>
            </p>
          </div>
        </section>

        <div className="projects-decoration-bottom">
          <span></span>
          <GiBookshelf />
          <span></span>
        </div>
      </Container>

      <ImageModal
        show={showImageModal}
        onHide={closeImage}
        imageSrc={selectedImage.src}
        imageAlt={selectedImage.alt}
        title={selectedImage.title}
      />
    </>
  );
};

export default Saradnja;
