import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Mentions Légales - Les Ptits Plans de Coline",
  description: "Mentions légales et politique de confidentialité de Les Ptits Plans de Coline.",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="py-16 bg-primary">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-8">
              Mentions Légales
            </h1>

            <div className="prose prose-gray max-w-none">
              <h2 className="text-2xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mt-8 mb-4">
                Éditeur du site
              </h2>
              <p className="text-secondary-light mb-4">
                <strong>Nom:</strong> Les Ptits Plans de Coline<br />
                <strong>Statut:</strong> Auto-entrepreneur<br />
                <strong>SIRET:</strong> [À compléter]<br />
                <strong>Adresse:</strong> Petit-Bourg, Guadeloupe<br />
                <strong>Email:</strong> lesptitsplansdecoline@gmail.com<br />
                <strong>Téléphone:</strong> +33 6 81 95 84 12
              </p>

              <h2 className="text-2xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-gray-900 mt-8 mb-4">
                Directeur de publication
              </h2>
              <p className="text-gray-700 mb-4">
                Coline [Nom de famille]
              </p>

              <h2 className="text-2xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-gray-900 mt-8 mb-4">
                Hébergement
              </h2>
              <p className="text-gray-700 mb-4">
                Ce site est hébergé par:<br />
                <strong>Vercel Inc.</strong><br />
                340 S Lemon Ave #4133<br />
                Walnut, CA 91789<br />
                États-Unis
              </p>

              <h2 className="text-2xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-gray-900 mt-8 mb-4">
                Propriété intellectuelle
              </h2>
              <p className="text-gray-700 mb-4">
                L&apos;ensemble de ce site relève de la législation française et internationale sur le droit d&apos;auteur 
                et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les 
                documents téléchargeables et les représentations iconographiques et photographiques.
              </p>
              <p className="text-gray-700 mb-4">
                La reproduction de tout ou partie de ce site sur un support électronique quel qu&apos;il soit est 
                formellement interdite sauf autorisation expresse du directeur de la publication.
              </p>

              <h2 className="text-2xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-gray-900 mt-8 mb-4" id="confidentialite">
                Politique de Confidentialité
              </h2>
              
              <h3 className="text-xl font-semibold text-secondary mt-6 mb-3">
                Collecte des données personnelles
              </h3>
              <p className="text-gray-700 mb-4">
                Les données personnelles collectées sur ce site sont uniquement celles que vous nous transmettez 
                volontairement via le formulaire de contact:
              </p>
              <ul className="list-disc pl-6 text-secondary-light mb-4">
                <li>Nom et prénom</li>
                <li>Adresse email</li>
                <li>Numéro de téléphone (optionnel)</li>
                <li>Message</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                Utilisation des données
              </h3>
              <p className="text-gray-700 mb-4">
                Les données collectées sont utilisées uniquement pour:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Répondre à vos demandes de contact</li>
                <li>Vous fournir des devis personnalisés</li>
                <li>Assurer le suivi de votre projet</li>
              </ul>
              <p className="text-gray-700 mb-4">
                Vos données ne sont jamais vendues, louées ou partagées avec des tiers à des fins commerciales.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                Conservation des données
              </h3>
              <p className="text-gray-700 mb-4">
                Vos données personnelles sont conservées pendant la durée nécessaire à la réalisation des 
                finalités mentionnées ci-dessus, et conformément aux obligations légales de conservation.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                Vos droits
              </h3>
              <p className="text-gray-700 mb-4">
                Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Droit d&apos;accès à vos données personnelles</li>
                <li>Droit de rectification de vos données</li>
                <li>Droit à l&apos;effacement de vos données</li>
                <li>Droit à la limitation du traitement</li>
                <li>Droit à la portabilité de vos données</li>
                <li>Droit d&apos;opposition au traitement</li>
              </ul>
              <p className="text-gray-700 mb-4">
                Pour exercer ces droits, vous pouvez nous contacter à l&apos;adresse: lesptitsplansdecoline@gmail.com
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                Cookies
              </h3>
              <p className="text-gray-700 mb-4">
                Ce site n&apos;utilise pas de cookies de tracking ou de publicité. Seuls des cookies techniques 
                nécessaires au bon fonctionnement du site peuvent être utilisés.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                Sécurité
              </h3>
              <p className="text-gray-700 mb-4">
                Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées pour 
                protéger vos données personnelles contre la destruction accidentelle ou illicite, la perte 
                accidentelle, l&apos;altération, la diffusion ou l&apos;accès non autorisé.
              </p>

              <h2 className="text-2xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-gray-900 mt-8 mb-4">
                Contact
              </h2>
              <p className="text-gray-700 mb-4">
                Pour toute question concernant ces mentions légales ou la politique de confidentialité, 
                vous pouvez nous contacter:
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Email:</strong> lesptitsplansdecoline@gmail.com<br />
                <strong>Téléphone:</strong> +33 6 81 95 84 12
              </p>

              <p className="text-sm text-secondary-lighter mt-8">
                Dernière mise à jour: {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
