export async function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function scrapeUrl(url: string): Promise<any> {
    // TODO: replace with real HTTP client / puppeteer / playwright
    const res = await fetch(url);
    return res.text();
}

export async function parsePayload(payload: any) {
    // TODO: real parser per retailer
    return {
      retailerId: 'RETAILER_ID',
      externalId: 'EXTERNAL_ID',
      title: 'Product title',
      price: 123,
      inStock: true,
      url: 'https://example.com',
      sku: undefined,
    };
}