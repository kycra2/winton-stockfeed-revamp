
import React from 'react';
import ProductLayout from '@/components/ProductLayout';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import SEOHead from '@/components/SEOHead';

const FeedQualityDeclarations = () => {
  return (
    <ProductLayout title="Feed Quality Declarations">
      <SEOHead
        title="Feed Quality Declarations | Winton Stock Feed"
        description="Download official feed quality declarations for Winton Stock Feed products. Dry feeds, liquid feeds, and molasses declarations available."
        keywords="feed quality declarations, feed analysis, stock feed quality, Winton Stock Feed"
        canonicalUrl="https://www.wintonstockfeed.co.nz/feed-quality-declarations"
      />
      <div className="space-y-8">
        <p className="text-lg leading-relaxed">
          
        </p>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h2 className="text-xl font-semibold text-wsf-blue-dark mb-4">Molasses Feed Declaration 24/25</h2>
            <p className="mb-4 text-gray-700">
              Feed declaration for Molasses products for the 2024-2025 season with detailed nutritional 
              information and quality specifications.
            </p>
            <Button 
              className="bg-wsf-blue hover:bg-wsf-blue-dark text-white"
              asChild
            >
              <a href="/documents/Molasses-Feed-Declaration-24-25.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Molasses Feed Declaration 24/25
              </a>
            </Button>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h2 className="text-xl font-semibold text-wsf-blue-dark mb-4">Dry Feed Declaration 24/25</h2>
            <p className="mb-4 text-gray-700">
              Feed declaration for dry feed products for the 2024-2025 season with detailed nutritional 
              information and quality specifications.
            </p>
            <Button 
              className="bg-wsf-blue hover:bg-wsf-blue-dark text-white"
              asChild
            >
              <a href="/documents/Dry-Feeds-Declaration-24-25.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Dry Feed Declaration 24/25
              </a>
            </Button>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h2 className="text-xl font-semibold text-wsf-blue-dark mb-4">Stock Feed Declaration 24/25</h2>
            <p className="mb-4 text-gray-700">
              Feed declaration for stock feed products for the 2024-2025 season with detailed nutritional 
              information and quality specifications.
            </p>
            <Button 
              className="bg-wsf-blue hover:bg-wsf-blue-dark text-white"
              asChild
            >
              <a href="/documents/Stock-Feed-Pellets-Declaration-24-25.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Stock Feed Pellets Declaration 24/25
              </a>
            </Button>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h2 className="text-xl font-semibold text-wsf-blue-dark mb-4">Dry Feed Declaration 25/26</h2>
            <p className="mb-4 text-gray-700">
              Feed declaration for dry feed products for the 2025-2026 season with detailed nutritional 
              information and quality specifications.
            </p>
            <Button 
              className="bg-wsf-blue hover:bg-wsf-blue-dark text-white"
              asChild
            >
              <a href="/documents/Feed_Declaration_Dry_Feeds_October_2025.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Dry Feed Declaration 25/26
              </a>
            </Button>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h2 className="text-xl font-semibold text-wsf-blue-dark mb-4">Molasses Feed Declaration 25/26</h2>
            <p className="mb-4 text-gray-700">
              Feed declaration for Molasses products for the 2025-2026 season with detailed nutritional 
              information and quality specifications.
            </p>
            <Button 
              className="bg-wsf-blue hover:bg-wsf-blue-dark text-white"
              asChild
            >
              <a href="/documents/Molasses-Feed-Declaration-25-26.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Molasses Feed Declaration 25/26
              </a>
            </Button>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h2 className="text-xl font-semibold text-wsf-blue-dark mb-4">Molasses Feed Declaration 26/27</h2>
            <p className="mb-4 text-gray-700">
              Feed declaration for Molasses products for the 2026-2027 season with detailed nutritional
              information and quality specifications.
            </p>
            <Button
              className="bg-wsf-blue hover:bg-wsf-blue-dark text-white"
              asChild
            >
              <a href="/documents/Molasses-Feed-Declaration-26-27.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Molasses Feed Declaration 26/27
              </a>
            </Button>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
            <h2 className="text-xl font-semibold text-wsf-blue-dark mb-4">Dry Feed Declaration 26/27</h2>
            <p className="mb-4 text-gray-700">
              Feed declaration for dry feed products for the 2026-2027 season with detailed nutritional
              information and quality specifications.
            </p>
            <Button
              className="bg-wsf-blue hover:bg-wsf-blue-dark text-white"
              asChild
            >
              <a href="/documents/Dry-Feeds-Declaration-26-27.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Dry Feed Declaration 26/27
              </a>
            </Button>
          </div>
        </div>
      </div>
    </ProductLayout>
  );
};

export default FeedQualityDeclarations;
