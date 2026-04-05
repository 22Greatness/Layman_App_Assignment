export class Article {
  constructor(data = {}) {
    this.id = data.article_id || data.id || '';
    this.title = data.title || '';
    this.description = data.description || '';
    this.content = data.content || '';
    this.imageUrl = data.image_url || data.imageUrl || null;
    this.sourceUrl = data.link || data.sourceUrl || '';
    this.sourceName = data.source_name || data.sourceName || '';
    this.category = data.category ? data.category[0] : (data.categoryLabel || 'Tech');
    this.pubDate = data.pubDate || new Date().toISOString();
    this.rewrittenTitle = data.rewrittenTitle || null;
  }

  get displayTitle() {
    return this.rewrittenTitle || this.title;
  }

  get timeAgo() {
    const now = new Date();
    const published = new Date(this.pubDate);
    const diffMs = now - published;
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHrs < 1) return 'Just now';
    if (diffHrs < 24) return `${diffHrs} hrs ago`;
    const diffDays = Math.floor(diffHrs / 24);
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
  }
}
