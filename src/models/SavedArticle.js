export class SavedArticle {
  constructor(data = {}) {
    this.id = data.id || '';
    this.userId = data.user_id || '';
    this.articleUrl = data.article_url || '';
    this.headline = data.headline || '';
    this.thumbnailUrl = data.thumbnail_url || null;
    this.articleSource = data.article_source || '';
    this.category = data.category || '';
    this.createdAt = data.created_at || new Date().toISOString();
  }

  get timeAgo() {
    const now = new Date();
    const saved = new Date(this.createdAt);
    const diffMs = now - saved;
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHrs < 1) return 'Just now';
    if (diffHrs < 24) return `Saved ${diffHrs} hrs ago`;
    const diffDays = Math.floor(diffHrs / 24);
    if (diffDays === 1) return 'Saved yesterday';
    return `Saved ${diffDays} days ago`;
  }
}
