import { NextResponse } from 'next/server';

const HOUSES = ['DATURA', 'IBOGA', 'PEYOTE', 'AYAHUASCA', 'KAVA'];

function extractHouse(categories = []) {
  for (const cat of categories) {
    const upper = (cat.name || '').toUpperCase().trim();
    if (HOUSES.includes(upper)) {
      return upper;
    }
  }
  return null;
}

function extractAttributeOptions(attributes = [], keyword) {
  const attr = attributes.find((a) => {
    const name = (a.name || '').toLowerCase();
    const slug = (a.slug || '').toLowerCase();
    return name.includes(keyword) || slug.includes(keyword);
  });
  return Array.isArray(attr?.options) ? attr.options : [];
}

async function fetchProductVariations(storeUrl, productId, consumerKey, consumerSecret) {
  try {
    const url = `${storeUrl}/wp-json/wc/v3/products/${productId}/variations?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}&per_page=30`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const variations = await res.json();
    if (!Array.isArray(variations)) return [];
    return variations.map((v) => {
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
        numericPrice: parseFloat(v.price || 0),
        regularPrice: v.regular_price ? `₹${v.regular_price}` : null,
        image: v.image?.src || null,
      };
    });
  } catch {
    return [];
  }
}

export async function GET() {
  const storeUrl = process.env.WC_STORE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  if (!storeUrl || !consumerKey || !consumerSecret) {
    return NextResponse.json({ error: 'Missing WooCommerce credentials' }, { status: 500 });
  }

  try {
    const url = `${storeUrl}/wp-json/wc/v3/products?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}&per_page=30`;
    console.log(`Fetching products from: ${url}`);

    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`WooCommerce API Error: ${response.status} - ${errorText}`);
      return NextResponse.json(
        { error: 'WooCommerce API error', status: response.status, details: errorText },
        { status: response.status }
      );
    }

    const products = await response.json();
    console.log(`Successfully fetched ${products.length} products`);

    const mappedProducts = await Promise.all(
      products.map(async (p) => {
        const price = parseFloat(p.price || 0);
        const regularPrice = parseFloat(p.regular_price || 0);
        const onSale = p.on_sale && price < regularPrice;
        const house = extractHouse(p.categories);
        const images = (p.images || []).map((img) => img.src).filter(Boolean);
        const colors = extractAttributeOptions(p.attributes, 'color');
        const sizes = extractAttributeOptions(p.attributes, 'size');

        const variations =
          p.type === 'variable'
            ? await fetchProductVariations(storeUrl, p.id, consumerKey, consumerSecret)
            : [];

        const displayCategory =
          p.categories?.find((c) => !HOUSES.includes((c.name || '').toUpperCase().trim()))?.name ||
          p.categories?.[0]?.name ||
          'Apparel';

        return {
          id: p.id,
          name: p.name,
          type: displayCategory,
          categories: (p.categories || []).map((c) => c.name).filter(Boolean),
          house: house || 'DATURA',
          price: `₹${p.price}`,
          numericPrice: price,
          was: onSale ? `₹${p.regular_price}` : null,
          saved: onSale ? `save ₹${Math.round(regularPrice - price)}` : null,
          image: images[0] || null,
          images,
          colors,
          sizes,
          variations,
          emoji: '👽',
          bg: '#0a0a0a',
          rotate: '0deg',
          badge: onSale
            ? { text: '🔥 SALE', type: 'fire' }
            : p.date_created && new Date() - new Date(p.date_created) < 7 * 24 * 60 * 60 * 1000
              ? { text: '✨ NEW', type: 'new' }
              : null,
        };
      })
    );

    return NextResponse.json(mappedProducts);
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch products', message: error.message }, { status: 500 });
  }
}
