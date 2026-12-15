/**
 * Plugin rehype pour les articles du blog « Carnet de route »
 * (src/content/carnet/) uniquement :
 * - regroupe chaque partie de l'article (un titre h2 et ce qui suit) dans
 *   une <section class="sa-article-section">, pour alterner les fonds ;
 * - marque les paragraphes qui ne contiennent que des photos
 *   (`sa-photos sa-photos--1` ou `sa-photos--2`) pour la mise en page.
 */
const estElement = (n, tag) =>
  n.type === 'element' && (!tag || n.tagName === tag);
const estVide = (n) => n.type === 'text' && !n.value.trim();

function marquerPhotos(node) {
  if (!estElement(node, 'p')) return node;
  const images = node.children.filter((c) => estElement(c, 'img'));
  const autres = node.children.filter(
    (c) => !estElement(c, 'img') && !estVide(c)
  );
  if (images.length === 0 || autres.length > 0) return node;
  return {
    ...node,
    children: images,
    properties: {
      ...node.properties,
      className: ['sa-photos', `sa-photos--${Math.min(images.length, 2)}`],
    },
  };
}

const nouvelleSection = () => ({
  type: 'element',
  tagName: 'section',
  properties: { className: ['sa-article-section'] },
  children: [
    {
      type: 'element',
      tagName: 'div',
      properties: { className: ['sa-article-section__inner'] },
      children: [],
    },
  ],
});

export default function rehypeCarnetSections() {
  return (tree, file) => {
    const chemin = String(file.path ?? file.history?.[0] ?? '');
    if (!chemin.replaceAll('\\', '/').includes('/content/carnet/')) return;

    const sections = [];
    let courante = nouvelleSection();
    for (const node of tree.children) {
      const contenu = courante.children[0].children;
      if (estElement(node, 'h2') && contenu.some((n) => estElement(n))) {
        sections.push(courante);
        courante = nouvelleSection();
      }
      courante.children[0].children.push(marquerPhotos(node));
    }
    sections.push(courante);
    tree.children = sections;
  };
}
