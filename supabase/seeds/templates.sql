-- PageLab seed templates
INSERT INTO public.templates (type, name, description, category, is_public, json_content) VALUES

('sales_page', 'Digital Course Sales Page', 'High-converting sales page template for online courses', 'Education', true, '{
  "projectType": "sales_page",
  "pageVariant": "default",
  "sections": [
    {"id": "hero-1", "type": "hero", "props": {"paddingTop": 80, "paddingBottom": 80}, "content": {"headline": "Master Your Skills in 30 Days or Your Money Back", "subheadline": "Join 10,000+ students who transformed their careers with our proven system", "primaryCta": {"text": "Enroll Now — $297", "url": "#"}, "badge": "Limited Time Offer"}},
    {"id": "benefits-1", "type": "benefits", "props": {"paddingTop": 60, "paddingBottom": 60}, "content": {"headline": "What You Will Learn", "items": [{"icon": "🎯", "title": "Core Framework", "description": "Master the fundamental principles that drive real results"}, {"icon": "⚡", "title": "Practical Skills", "description": "Apply what you learn immediately with hands-on exercises"}, {"icon": "💡", "title": "Expert Insights", "description": "Learn from industry experts with proven track records"}], "columns": 3}},
    {"id": "cta-1", "type": "cta", "props": {"paddingTop": 60, "paddingBottom": 60}, "content": {"headline": "Start Your Journey Today", "subheadline": "Join thousands of successful students", "buttonText": "Get Instant Access", "buttonUrl": "#", "supportText": "30-day money back guarantee. No questions asked."}}
  ]
}'),

('quiz', 'Lead Generation Quiz', 'A 5-step quiz funnel for lead generation', 'Marketing', true, '{
  "quizType": "lead_generation",
  "title": "Find Your Perfect Solution",
  "settings": {"showProgressBar": true, "allowBack": true},
  "steps": [
    {"id": "step-1", "type": "info", "title": "Discover Your Perfect Match", "description": "Answer 4 quick questions to get your personalized recommendation.", "required": false},
    {"id": "step-2", "type": "question", "title": "What is your biggest challenge right now?", "inputType": "single_choice", "required": false, "options": [{"id": "o1", "text": "Not enough leads", "value": "leads"}, {"id": "o2", "text": "Low conversion rate", "value": "conversion"}, {"id": "o3", "text": "Inconsistent revenue", "value": "revenue"}, {"id": "o4", "text": "Team management", "value": "team"}]},
    {"id": "step-3", "type": "question", "title": "How long have you been in business?", "inputType": "single_choice", "required": false, "options": [{"id": "o5", "text": "Just starting out", "value": "new"}, {"id": "o6", "text": "1-3 years", "value": "early"}, {"id": "o7", "text": "3+ years", "value": "established"}]},
    {"id": "step-4", "type": "loading", "loadingText": "Analyzing your answers...", "loadingDuration": 3000, "required": false},
    {"id": "step-5", "type": "lead_capture", "title": "Your personalized plan is ready!", "subtitle": "Enter your email to receive your custom strategy", "leadFields": ["name", "email"], "required": false},
    {"id": "step-6", "type": "result", "resultTitle": "Your Plan Is Ready!", "resultDescription": "Based on your answers, we have created a custom strategy for you. Check your email for the full report.", "resultCtaText": "Book Your Free Strategy Call", "resultCtaUrl": "#", "required": false}
  ]
}'),

('chatbot', 'Sales Qualification Bot', 'A chatbot to qualify leads and book calls', 'Sales', true, '{
  "botName": "Alex",
  "settings": {"primaryColor": "#3B82F6", "showTypingIndicator": true},
  "nodes": [
    {"id": "start", "type": "message", "position": {"x": 250, "y": 50}, "data": {"message": "Hi! I am Alex 👋 I am here to help you get started. This will only take 2 minutes.", "typingDelay": 800}},
    {"id": "node-2", "type": "quick_replies", "position": {"x": 250, "y": 200}, "data": {"message": "What brings you here today?", "replies": [{"id": "r1", "text": "I want to learn more", "value": "learn"}, {"id": "r2", "text": "I need a demo", "value": "demo"}, {"id": "r3", "text": "I want pricing", "value": "pricing"}]}},
    {"id": "node-3", "type": "input", "position": {"x": 250, "y": 370}, "data": {"prompt": "Great! What is your name?", "inputType": "name", "variableName": "name", "placeholder": "Your first name"}},
    {"id": "node-4", "type": "input", "position": {"x": 250, "y": 520}, "data": {"prompt": "And your email so I can send you more info?", "inputType": "email", "variableName": "email", "placeholder": "you@example.com"}},
    {"id": "node-end", "type": "cta", "position": {"x": 250, "y": 680}, "data": {"headline": "You are all set!", "buttonText": "Book a Free 30-min Call", "buttonUrl": "#", "description": "A team member will reach out within 24 hours."}}
  ],
  "edges": [
    {"id": "e1", "source": "start", "target": "node-2"},
    {"id": "e2", "source": "node-2", "target": "node-3"},
    {"id": "e3", "source": "node-3", "target": "node-4"},
    {"id": "e4", "source": "node-4", "target": "node-end"}
  ]
}');
