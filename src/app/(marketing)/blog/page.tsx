import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { blogPosts } from '@/lib/blog-data';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Insights, tutorials, and updates from the CodeLens team.',
};

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Blog</h1>
          <p className="text-muted-foreground text-lg">
            Insights, tutorials, and updates from the CodeLens team.
          </p>
        </div>

        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <BlogPostCard key={post.slug} post={post} featured={index === 0} />
          ))}
        </div>
      </div>
    </div>
  );
}

interface BlogPostCardProps {
  post: (typeof blogPosts)[number];
  featured?: boolean;
}

function BlogPostCard({ post, featured }: BlogPostCardProps) {
  return (
    <Card className={featured ? 'border-primary/50' : ''}>
      <CardHeader>
        <div className="mb-2 flex items-center gap-2">
          <Badge variant="secondary">{post.category}</Badge>
          {featured && <Badge>Featured</Badge>}
        </div>
        <CardTitle className="text-2xl">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </CardTitle>
        <CardDescription className="text-base">{post.excerpt}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary/10 text-primary">
                {post.author.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{post.author.name}</p>
              <p className="text-muted-foreground text-xs">{post.author.role}</p>
            </div>
          </div>
          <div className="text-muted-foreground flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="text-primary mt-4 inline-flex items-center text-sm font-medium hover:underline"
        >
          Read more
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
