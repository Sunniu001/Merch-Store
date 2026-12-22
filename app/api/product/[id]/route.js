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
              const vPrice = parseFloat(v.price || 0);
              const vReg = parseFloat(v.regular_price || 0);
              return {
                id: v.id,
                sku: v.sku || null,
                color: colorAttr?.option || null,
                size: sizeAttr?.option || null,
                price: v.price ? `₹${v.price}` : null,
                numericPrice: vPrice,
                regularPrice: v.regular_price && v.on_sale && vPrice < vReg ? `₹${v.regular_price}` : null,
                onSale: Boolean(v.on_sale && vPrice < vReg),
                stockStatus: v.stock_status || 'instock',
                inStock: v.stock_status !== 'outofstock',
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
    const onSale = Boolean(p.on_sale && regularPrice > 0 && price < regularPrice);
    const house = extractHouse(p.categories);
    const displayCategory =
      p.categories?.find((c) => !HOUSES.includes((c.name || '').toUpperCase().trim()))?.name ||
      p.categories?.[0]?.name ||
      'Apparel';

    const mappedProduct = {
      id: p.id,
      sku: p.sku || null,
      name: p.name,
      description: p.description || '',
      short_description: p.short_description || '',
      type: displayCategory,
      categories: (p.categories || []).map((c) => c.name).filter(Boolean),
      house,
      price: `₹${p.price}`,
      numericPrice: price,
      was: onSale ? `₹${p.regular_price}` : null,
      saved: onSale ? `save ₹${Math.round(regularPrice - price)}` : null,
      onSale,
      taxStatus: p.tax_status || 'taxable',
      stockStatus: p.stock_status || 'instock',
      stockQuantity: p.stock_quantity ?? null,
      inStock: p.stock_status !== 'outofstock',
      image: p.images?.[0]?.src || null,
      images: (p.images || []).map((img) => img.src).filter(Boolean),
      colors: extractAttributeOptions(p.attributes, 'color'),
      sizes: extractAttributeOptions(p.attributes, 'size'),
      variations,
      emoji: '👽',
      bg: '#171719',
      badge: onSale ? { text: 'SALE', type: 'fire' } : null,
      attributes: p.attributes || [],
    };

    return NextResponse.json(mappedProduct);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}
