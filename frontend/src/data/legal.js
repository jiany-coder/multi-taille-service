import { SITE } from "@/data/site";

const adresse = SITE.street + ", " + SITE.postalCode + " " + SITE.city;

export const LEGAL_PAGES = [
  {
    slug: "mentions-legales",
    title: "Mentions légales | Multi Taille Services — Lisieux",
    meta: "Mentions légales de Multi Taille Services, élagueur, jardinier et paysagiste à Lisieux : éditeur, SIRET, hébergeur, propriété intellectuelle.",
    h1: "Mentions légales",
    intro: "Conformément à la loi pour la confiance dans l'économie numérique, voici les informations légales relatives au site multi-taille-services.online.",
    sections: [
      {
        h2: "Éditeur du site",
        paras: [
          "Raison sociale : " + SITE.name + ".",
          "Exploitant et directeur de la publication : " + SITE.legalOwner + ".",
          "Siège : " + adresse + ".",
          "SIRET : " + SITE.siretDisplay + ".",
          "Téléphone : " + SITE.phoneDisplay + ".",
          "Activité : élagage, abattage, taille de haie, entretien de jardin et d'espaces verts, paysagisme.",
        ],
      },
      {
        h2: "Hébergement",
        paras: [
          "Le site est hébergé par Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis (cloudflare.com).",
          "Le nom de domaine est enregistré chez OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.",
        ],
      },
      {
        h2: "Propriété intellectuelle",
        paras: [
          "L'ensemble du contenu du site (textes, images, logo, structure) est la propriété de " + SITE.name + ", sauf mention contraire. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite.",
        ],
      },
      {
        h2: "Responsabilité",
        paras: [
          "Les informations publiées, notamment les conseils d'entretien et les périodes d'intervention, sont données à titre indicatif. Elles ne remplacent pas le devis ni la visite sur place d'un professionnel.",
          "Les liens vers des sites tiers n'engagent pas la responsabilité de l'éditeur quant à leur contenu.",
        ],
      },
      {
        h2: "Contact",
        paras: ["Pour toute question concernant le site, appelez le " + SITE.phoneDisplay + " ou écrivez-nous à l'adresse du siège : " + adresse + "."],
      },
    ],
  },
  {
    slug: "politique-de-confidentialite",
    title: "Politique de confidentialité | Multi Taille Services — Lisieux",
    meta: "Politique de confidentialité de Multi Taille Services : données personnelles, cookies, vos droits RGPD.",
    h1: "Politique de confidentialité",
    intro: "Cette page explique quelles données personnelles peuvent être traitées lorsque vous utilisez le site et quels sont vos droits.",
    sections: [
      {
        h2: "Responsable du traitement",
        paras: [SITE.name + ", représenté par " + SITE.legalOwner + ", " + adresse + " (SIRET " + SITE.siretDisplay + ")."],
      },
      {
        h2: "Données collectées",
        paras: [
          "Le site ne propose pas de formulaire et ne crée pas de compte utilisateur. Le contact se fait par téléphone.",
          "Si vous nous appelez ou nous écrivez, nous utilisons les informations que vous nous donnez (nom, numéro de téléphone, adresse du chantier) uniquement pour répondre à votre demande, établir un devis et réaliser la prestation.",
        ],
      },
      {
        h2: "Cookies et mesure d'audience",
        paras: [
          "Le site n'utilise pas de cookie publicitaire ni d'outil de suivi nominatif.",
          "Les polices de caractères sont chargées depuis Google Fonts : votre adresse IP peut être transmise à Google à cette occasion. L'hébergeur Cloudflare peut également traiter des données techniques (adresse IP, journaux) pour assurer la sécurité et le bon fonctionnement du site.",
        ],
      },
      {
        h2: "Durée de conservation",
        paras: [
          "Les données de contact liées à un devis sont conservées le temps nécessaire à la relation commerciale, puis selon les durées légales de conservation des documents comptables.",
        ],
      },
      {
        h2: "Vos droits",
        paras: [
          "Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition, de limitation et de portabilité de vos données. Pour l'exercer, contactez-nous par téléphone ou par courrier à l'adresse du siège.",
          "Vous pouvez aussi introduire une réclamation auprès de la CNIL (cnil.fr).",
        ],
      },
    ],
  },
];
