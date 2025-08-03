import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MessageCircle, FileText, Sparkles } from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-16">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-foreground rounded-lg mb-6">
              <MessageCircle className="w-6 h-6 text-background" />
            </div>
            <h1 className="text-3xl md:text-5xl font-medium text-foreground mb-6 leading-tight">
              AI Chat Assistant
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Ask questions, get answers, and explore ideas with an intelligent conversation partner
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center mb-4 mx-auto">
                <MessageCircle className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="font-medium text-foreground mb-2">Smart Conversations</h3>
              <p className="text-sm text-muted-foreground">Natural, context-aware discussions with streaming responses</p>
            </div>
            
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center mb-4 mx-auto">
                <FileText className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="font-medium text-foreground mb-2">Document Analysis</h3>
              <p className="text-sm text-muted-foreground">Upload and analyze PDF documents with intelligent insights</p>
            </div>
            
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center mb-4 mx-auto">
                <Sparkles className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="font-medium text-foreground mb-2">Clean Interface</h3>
              <p className="text-sm text-muted-foreground">Minimal design focused on content and ease of use</p>
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <Button
              onClick={() => navigate('/chat')}
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 px-8 py-3 text-base font-medium perplexity-button w-full sm:w-auto"
            >
              Start Chatting
              <MessageCircle className="w-4 h-4 ml-2" />
            </Button>
            <p className="text-sm text-muted-foreground">
              No sign-up required • Try it instantly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}