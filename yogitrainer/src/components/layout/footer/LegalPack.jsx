
import { useState } from "react";
import PopUp from "../../ui/modal/PopUp";
import styles from "./legalPack.module.css";

export default function LegalPack() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={styles.footerLink}
        aria-label="Ouvrir les mentions légales et CGV"
      >
        Mentions légales &amp; CGV
      </button>

      <PopUp isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className={styles.legalContent}>
          <section>
            <h2>Mentions légales</h2>
            <p>
              Éditeur : Scherazade A<br />
              Adresse : 12 Rue du Yoga, 75001 Paris<br />
              Email : contact@pastelle-yoga.fr<br />
              Statut : Auto-entrepreneur / SIRET : 123 456 789 00012
            </p>
            <p>
              Hébergeur : Vercel / 340 S. B. / contact@vercel.com<br />
              Responsable de publication : Scherazade A
            </p>
            <p>
              Tous les contenus (textes, images, vidéos) sont la propriété
              exclusive de l’éditeur. Toute reproduction est interdite sans
              autorisation écrite.
            </p>
          </section>

          <section>
            <h2>Politique de confidentialité</h2>
            <p>
              Nous collectons des données personnelles via formulaires,
              newsletter et réservation en ligne.
            </p>
            <p>Base légale : consentement ou exécution de contrat.</p>
            <p>Vos droits : accès, rectification, suppression, opposition.</p>
            <p>
              Cookies : consentement explicite avant tout cookie non
              essentiel, possibilité de retirer ce consentement à tout
              moment.
            </p>
            <p>
              Partage avec prestataires : paiement sécurisé, hébergement,
              analytics.
            </p>
            <p>Contact RGPD : contact@pastelle-yoga.fr</p>
          </section>

          <section>
            <h2>Conditions générales de vente</h2>

            <h3>Produits physiques</h3>
            <p>
              Droit de rétractation : 14 jours, retour à la charge de
              l'acheteur.
            </p>

            <h3>Contenus numériques (vidéos et cours)</h3>
            <p>
              Livraison instantanée : renonciation explicite au droit de
              rétractation, dans les conditions prévues par la loi.
            </p>

            <h3>Réservations en ligne</h3>
            <p>
              Annulation possible selon les conditions du cours,
              remboursement selon les modalités précisées à l’inscription.
            </p>

            <h3>Paiement et sécurité</h3>
            <p>
              Paiement sécurisé via prestataires tiers. Preuve électronique
              conservée.
            </p>

            <h3>Responsabilité</h3>
            <p>
              Les responsabilités prévues par la loi restent applicables.
              La pratique du yoga doit être adaptée aux capacités de chacun.
            </p>

            <h3>Litiges</h3>
            <p>
              Le droit français s'applique sous réserve des règles impératives
              de protection des consommateurs. Les informations relatives à la
              médiation de la consommation doivent être précisées si nécessaire.
            </p>
          </section>
        </div>
      </PopUp>
    </>
  );
}
