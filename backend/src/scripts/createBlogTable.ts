import { connectDB } from '../config/database';
import BlogPost from '../models/BlogPost';

async function createBlogTable() {
  try {
    console.log('Connecting to database...');
    await connectDB();
    
    console.log('Creating sample blog posts...');
    
    // Create some sample blog posts
    const samplePosts = [
      {
        title: 'Getting Started with Modern Web Development',
        content: `# Getting Started with Modern Web Development

In this comprehensive guide, we'll explore the latest trends and technologies in web development that are shaping the future of the internet.

## Introduction

Web development has evolved significantly over the past few years. With the introduction of new frameworks, tools, and methodologies, developers now have more power than ever to create amazing user experiences.

## Key Technologies

### React
React has become the de facto standard for building user interfaces. Its component-based architecture makes it easy to build reusable and maintainable code.

### Next.js
Next.js builds on top of React to provide additional features like server-side rendering, static site generation, and API routes.

### TypeScript
TypeScript adds static typing to JavaScript, making it easier to catch errors during development and improving code quality.

## Best Practices

1. **Component Design**: Keep components small and focused on a single responsibility
2. **State Management**: Use appropriate state management solutions for your application size
3. **Performance**: Optimize for performance from the start
4. **Testing**: Write tests for your components and business logic

## Conclusion

Modern web development is exciting and constantly evolving. By staying up-to-date with the latest technologies and best practices, you can build amazing applications that provide great user experiences.`,
        excerpt: 'Learn about modern web development practices and tools that can help you build better applications.',
        author: 'Admin User',
        authorEmail: 'admin@example.com',
        status: 'published' as const,
        tags: ['web development', 'javascript', 'react', 'typescript'],
        category: 'Technology',
        featuredImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop'
      },
      {
        title: 'The Future of Digital Marketing',
        content: `# The Future of Digital Marketing

Digital marketing is evolving rapidly with new technologies and platforms emerging every day. In this article, we'll explore the trends that are shaping the future of digital marketing.

## Current Trends

### Artificial Intelligence
AI is revolutionizing how marketers understand and engage with their audiences. From chatbots to predictive analytics, AI is making marketing more personalized and effective.

### Video Marketing
Video content continues to dominate social media and search results. Short-form videos, live streaming, and interactive content are becoming increasingly important.

### Voice Search Optimization
With the rise of smart speakers and voice assistants, optimizing for voice search is becoming crucial for businesses.

## Emerging Technologies

### Augmented Reality
AR is creating new opportunities for immersive marketing experiences. From virtual try-ons to interactive advertisements, AR is changing how brands connect with consumers.

### Blockchain and Web3
The decentralized web is opening up new possibilities for marketing, including NFTs, cryptocurrency payments, and decentralized social platforms.

## Strategies for Success

1. **Personalization**: Use data to create personalized experiences
2. **Omnichannel**: Ensure consistent messaging across all touchpoints
3. **Content Quality**: Focus on creating valuable, engaging content
4. **Measurement**: Track and analyze performance metrics

## Conclusion

The future of digital marketing is bright and full of opportunities. By embracing new technologies and focusing on customer experience, businesses can stay ahead of the competition.`,
        excerpt: 'Discover the latest trends and strategies in digital marketing for 2024.',
        author: 'Admin User',
        authorEmail: 'admin@example.com',
        status: 'published' as const,
        tags: ['marketing', 'digital', 'strategy', 'ai'],
        category: 'Business',
        featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop'
      },
      {
        title: 'Building Scalable Applications',
        content: `# Building Scalable Applications

When building applications that need to handle millions of users, scalability becomes crucial. In this guide, we'll explore the principles and practices of building scalable applications.

## What is Scalability?

Scalability refers to the ability of a system to handle increased load by adding resources. There are two main types of scalability:

### Vertical Scaling
Adding more power to existing machines (CPU, RAM, storage).

### Horizontal Scaling
Adding more machines to handle increased load.

## Key Principles

### 1. Stateless Design
Design your application to be stateless so that any server can handle any request.

### 2. Database Optimization
Optimize your database queries and consider using caching strategies.

### 3. Load Balancing
Distribute traffic across multiple servers to prevent any single server from becoming overwhelmed.

### 4. Caching
Implement caching at multiple levels to reduce database load and improve response times.

## Architecture Patterns

### Microservices
Break your application into smaller, independent services that can be scaled individually.

### Event-Driven Architecture
Use events to decouple services and enable asynchronous processing.

### CQRS (Command Query Responsibility Segregation)
Separate read and write operations to optimize for different use cases.

## Monitoring and Observability

### Metrics
Track key performance indicators like response time, throughput, and error rates.

### Logging
Implement comprehensive logging to help with debugging and monitoring.

### Alerting
Set up alerts for critical issues that require immediate attention.

## Conclusion

Building scalable applications requires careful planning and consideration of many factors. By following these principles and patterns, you can build applications that can grow with your business.`,
        excerpt: 'Learn about building scalable applications that can grow with your business.',
        author: 'Admin User',
        authorEmail: 'admin@example.com',
        status: 'draft' as const,
        tags: ['scalability', 'architecture', 'performance', 'microservices'],
        category: 'Technology',
        featuredImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop'
      }
    ];

    // Insert sample posts
    for (const postData of samplePosts) {
      const existingPost = await BlogPost.findOne({ title: postData.title });
      if (!existingPost) {
        const blogPost = new BlogPost(postData);
        await blogPost.save();
        console.log(`Created sample post: ${postData.title}`);
      }
    }

    console.log('Sample blog posts created successfully!');
    
  } catch (error) {
    console.error('Error creating blog posts:', error);
  } finally {
    process.exit(0);
  }
}

// Run the script if called directly
if (require.main === module) {
  createBlogTable();
}

export default createBlogTable;
