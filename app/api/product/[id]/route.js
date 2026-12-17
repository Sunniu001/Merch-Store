import { NextResponse } from 'next/server';

const HOUSES = ['DATURA', 'IBOGA', 'PEYOTE', 'AYAHUASCA', 'KAVA'];

function extractHouse(categories = []) {
  for (const cat of categories) {
    const upper = (cat.name || '').toUpperCase().trim();
    if (HOUSES.includes(upper)) return upper;
  }
  return 'DATURA';
}

function extractAttributeOptions(attributes = [], keyword) {
  const attr = attributes.find((a) => {
    const name = (a.name || '').toLowerCase();
    const slug = (a.slug || '').toLowerCase();
    return name.includes(keyword) || slug.includes(keyword);
  });
  return Array.isArray(attr?.options) ? attr.options : [];
}

export async function GET(request, { params }) {
  const { id } = await params;
  const storeUrl = process.env.WC_STORE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  if (!storeUrl || !consumerKey || !consumerSecret) {
    return NextResponse.json({ error: 'Missing WooCommerce credentials' }, { status: 500 });
  }

  try {
    const url = `${storeUrl}/wp-json/wc/v3/products/${id}?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}`;
    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const p = await response.json();

    let variations = [];
    if (p.type === 'variable') {
      try {
        const varUrl = `${storeUrl}/wp-json/wc/v3/products/${id}/variations?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}&per_page=30`;
        const varRes = await fetch(varUrl, { cache: 'no-store' });
        if (varRes.ok) {
          const rawVars = await varRes.json();
          if (Array.isArray(rawVars)) {
            variations = rawVars.map((v) => {
              const colorAttr = v.attributes?.find(
                (a) => (a.name || '').toLowerCase().includes('color') || (a.slug || '').toLowerCase().includes('color')
              );
              const sizeAttr = v.attributes?.find(
                (a) => (a.name || '').toLowerCase().includes('size') || (a.slug || '').toLowerCase().includes('size')
              );
              return {
                id: v.id,
                color: colorAttr?.option || null,
                size: sizeAttr?.option || null,
                price: v.price ? `₹${v.price}` : null,
                regularPrice: v.regular_price ? `₹${v.regular_price}` : null,
                image: v.image?.src || null,
              };
            });
          }
        }
      } catch {
        variations = [];
      }
    }

    const price = parseFloat(p.price || 0);
    const regularPrice = parseFloat(p.regular_price || 0);
    const onSale = p.on_sale && price < regularPrice;
    const house = extractHouse(p.categories);
    const displayCategory =
      p.categories?.find((c) => !HOUSES.includes((c.name || '').toUpperCase().trim()))?.name ||
      p.categories?.[0]?.name ||
      'Apparel';

    const mappedProduct = {
      id: p.id,
      name: p.name,
      description: p.description,
      short_description: p.short_description,
      type: displayCategory,
      house,
      price: `₹${p.price}`,
      was: onSale ? `₹${p.regular_price}` : null,
      saved: onSale ? `save ₹${Math.round(regularPrice - price)}` : null,
      image: p.images?.[0]?.src || null,
      images: (p.images || []).map((img) => img.src).filter(Boolean),
      colors: extractAttributeOptions(p.attributes, 'color'),
      sizes: extractAttributeOptions(p.attributes, 'size'),
      variations,
      emoji: '👽',
      bg: '#0a0a0a',
      badge: onSale ? { text: '🔥 SALE', type: 'fire' } : null,
      attributes: p.attributes || [],
    };

    return NextResponse.json(mappedProduct);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}
