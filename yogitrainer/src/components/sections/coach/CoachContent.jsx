import styles from "./coach.module.css";

export default function CoachContent() {
  return (
    <div className={styles.coachContent}>
      <article>
        <p className={styles.shortQuote}>
          Mon rapport au mouvement a toujours été une évidence. Il est le fil
          conducteur de ma vie.
        </p>

        <div className={styles.contentUnderpart}>
          <p>
            D’abord à travers la danse et la musique, qui m’ont appris le rythme,
            la rigueur et l’expression libre du corps.
          </p>

          <figure>
            <img
              src="/images/coachType/illustrations/illustration2.webp"
              alt="Illustration de yoga"
              loading="lazy"
              decoding="async"
              width={500}
              height={450}
            />
            <figcaption>
              Posture d'ouverture enseignée lors de la formation à Mysore
            </figcaption>
          </figure>
        </div>

        <p>
          Puis, plus tard, le yoga est venu comme un souffle, une rencontre
          profonde, apaisante, exigeante aussi.
        </p>
      </article>

      <article>
        <p>
          C’est en Inde, à Mysore, berceau du Hatha et de l’Ashtanga, que je
          choisis de me former à l’enseignement en 2018.
        </p>

        <div className={styles.contentUnderpart}>
          <figure>
            <img
              src="/images/coachType/illustrations/illustration5.webp"
              alt="Illustration de yoga"
              loading="lazy"
              decoding="async"
              width={500}
              height={566}
            />
            <figcaption>
              Posture d'ouverture enseignée lors de la formation à Mysore
            </figcaption>
          </figure>

          <p>
            Ce premier diplôme marque un tournant, le début d’une transmission
            que je ne cesse depuis d’enrichir et d’approfondir.
          </p>
        </div>
      </article>

      <article>
        <p>Je me suis formée auprès de figures inspirantes :</p>

        <ul>
          <li>Yoga pré et postnatal, Bernadette de Gasquet 2020</li>
          <li>Yoga de la femme, Tatiana Elle 2022</li>
          <li>Yin Yoga, Faty Kara 2023</li>
          <li>Mobilité fonctionnelle &amp; FRC, Maeva Boldron 2024</li>
          <li>Vinyasa avancé, Gerard Arnaud 2023–2024</li>
        </ul>
      </article>

      <article>
        <p>
          Ma pratique est fluide, intuitive, précise. J’enseigne un yoga
          moderne, vivant.
        </p>
      </article>

      <article>
        <blockquote>
          <p>« Le yoga, c’est comme la musique... »</p>
          <footer>
            — <cite>B.K.S. Iyengar</cite>
          </footer>
        </blockquote>

        <figure>
          <img
            src="/images/coachType/illustrations/illustration3.webp"
            alt="Illustration de yoga"
            loading="lazy"
            decoding="async"
            width={750}
            height={294}
          />
        </figure>
      </article>
    </div>
  );
}