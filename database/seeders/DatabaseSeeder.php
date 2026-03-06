<?php

namespace Database\Seeders;

use App\Models\Agent;
use App\Models\AgentJob;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Clear existing data
        Agent::truncate();
        AgentJob::truncate();

        $agents = [
            [
                'name' => 'Devin',
                'slug' => 'devin',
                'avatar_color' => '#6366f1',
                'description' => 'Autonomous software engineer that plans, codes, and ships features end-to-end',
                'about' => 'Devin is the world\'s first fully autonomous AI software engineer, developed by Cognition AI. Capable of handling complex engineering tasks from start to finish — from reading documentation to deploying code — Devin works independently while keeping you in the loop.',
                'category' => 'coding',
                'pricing_monthly' => 50000, // $500
                'rating' => 4.5,
                'uptime_percent' => 99.8,
                'tasks_completed' => 12847,
                'avg_response_time' => '2.3s',
                'builder_name' => 'Cognition AI',
                'builder_url' => 'https://cognition.ai',
                'is_featured' => true,
                'is_trending' => true,
                'capabilities' => [
                    'Full-stack web development',
                    'Bug identification and fixing',
                    'Codebase exploration and refactoring',
                    'API integrations',
                    'Automated testing and CI/CD',
                ],
                'reviews' => [
                    ['author' => 'Sarah K., CTO @ FinTech startup', 'text' => 'Devin shipped an entire authentication module while I was in meetings. Zero hand-holding required.', 'rating' => 5],
                    ['author' => 'Marcus R., Indie Hacker', 'text' => 'Cut my development time by 70%. The ROI on $500/mo is insane.', 'rating' => 5],
                    ['author' => 'Elena T., Engineering Manager', 'text' => 'Handles junior-level tasks autonomously, freeing my team for architecture work.', 'rating' => 4],
                ],
            ],
            [
                'name' => 'Cursor Agent',
                'slug' => 'cursor-agent',
                'avatar_color' => '#0ea5e9',
                'description' => 'AI pair programmer that understands your codebase and ships features fast',
                'about' => 'Cursor Agent is the agentic mode of the Cursor AI code editor, enabling fully autonomous coding sessions. It reads your entire codebase, understands context, and executes multi-file changes with precision. Used by hundreds of thousands of developers worldwide.',
                'category' => 'coding',
                'pricing_monthly' => 2000, // $20
                'rating' => 4.7,
                'uptime_percent' => 99.9,
                'tasks_completed' => 284901,
                'avg_response_time' => '0.8s',
                'builder_name' => 'Cursor',
                'builder_url' => 'https://cursor.com',
                'is_featured' => true,
                'is_trending' => true,
                'capabilities' => [
                    'Multi-file code generation',
                    'Codebase-aware refactoring',
                    'Real-time pair programming',
                    'Automated code reviews',
                    'Test generation',
                ],
                'reviews' => [
                    ['author' => 'James L., Full-stack Dev', 'text' => 'At $20/mo this is the best deal in tech. My productivity is up 3x.', 'rating' => 5],
                    ['author' => 'Priya N., Startup Founder', 'text' => 'Built our MVP in 2 weeks instead of 2 months. Mind-blowing.', 'rating' => 5],
                    ['author' => 'David C., Senior Engineer', 'text' => 'Handles boilerplate perfectly, occasionally needs guidance on complex logic.', 'rating' => 4],
                ],
            ],
            [
                'name' => 'Harvey',
                'slug' => 'harvey',
                'avatar_color' => '#8b5cf6',
                'description' => 'Elite AI legal counsel for research, drafting, and due diligence at scale',
                'about' => 'Harvey is the AI platform built specifically for the legal industry, trusted by Am Law 100 firms and Fortune 500 legal teams. Harvey handles legal research, contract drafting, due diligence, and regulatory analysis with the precision of a seasoned attorney.',
                'category' => 'legal',
                'pricing_monthly' => 500000, // $5,000
                'rating' => 4.6,
                'uptime_percent' => 99.7,
                'tasks_completed' => 8432,
                'avg_response_time' => '4.1s',
                'builder_name' => 'Harvey AI',
                'builder_url' => 'https://harvey.ai',
                'is_featured' => true,
                'is_trending' => false,
                'capabilities' => [
                    'Legal research and case law analysis',
                    'Contract drafting and review',
                    'Due diligence automation',
                    'Regulatory compliance monitoring',
                    'M&A document analysis',
                ],
                'reviews' => [
                    ['author' => 'Robert A., Managing Partner', 'text' => 'Harvey completed a due diligence review in 4 hours that would have taken my team 2 weeks. Extraordinary.', 'rating' => 5],
                    ['author' => 'Jennifer M., General Counsel', 'text' => 'The accuracy on contract review is better than most junior associates. We\'ve integrated it into every deal.', 'rating' => 5],
                    ['author' => 'Thomas B., Legal Operations', 'text' => 'Significant time savings on research. Still requires partner review but cuts billable hours substantially.', 'rating' => 4],
                ],
            ],
            [
                'name' => 'Sierra Agent',
                'slug' => 'sierra-agent',
                'avatar_color' => '#10b981',
                'description' => 'Enterprise-grade AI customer service that resolves tickets autonomously 24/7',
                'about' => 'Sierra\'s conversational AI platform handles customer inquiries with human-level empathy and precision. Built for enterprise scale, Sierra agents learn your products, policies, and tone — then handle everything from simple FAQs to complex multi-step resolutions without escalation.',
                'category' => 'support',
                'pricing_monthly' => 300000, // $3,000
                'rating' => 4.4,
                'uptime_percent' => 99.95,
                'tasks_completed' => 1284729,
                'avg_response_time' => '0.3s',
                'builder_name' => 'Sierra AI',
                'builder_url' => 'https://sierra.ai',
                'is_featured' => true,
                'is_trending' => true,
                'capabilities' => [
                    'Tier-1 ticket resolution',
                    'Order tracking and modifications',
                    'Refund and return processing',
                    'Escalation routing with context',
                    'Multi-channel support (chat, email, SMS)',
                ],
                'reviews' => [
                    ['author' => 'Amanda P., VP Customer Success', 'text' => 'Sierra handles 78% of our tickets without human intervention. CSAT actually went up.', 'rating' => 5],
                    ['author' => 'Kevin R., Head of Support', 'text' => 'The empathy in responses is remarkable. Customers often don\'t realize they\'re talking to AI.', 'rating' => 4],
                    ['author' => 'Lisa W., CX Director', 'text' => 'Strong performance on common queries. Complex edge cases still need human review.', 'rating' => 4],
                ],
            ],
            [
                'name' => 'Jasper',
                'slug' => 'jasper',
                'avatar_color' => '#f59e0b',
                'description' => 'AI content powerhouse for marketing teams — blogs, ads, social, and more',
                'about' => 'Jasper is the leading AI content platform used by 100,000+ marketing teams. With deep brand voice training and SEO integration, Jasper generates on-brand content at scale across every channel. From long-form blog posts to viral social copy, Jasper understands your audience.',
                'category' => 'content',
                'pricing_monthly' => 9900, // $99
                'rating' => 4.3,
                'uptime_percent' => 99.6,
                'tasks_completed' => 4829012,
                'avg_response_time' => '1.5s',
                'builder_name' => 'Jasper AI',
                'builder_url' => 'https://jasper.ai',
                'is_featured' => true,
                'is_trending' => false,
                'capabilities' => [
                    'Long-form blog and article writing',
                    'Ad copy and landing pages',
                    'Social media content at scale',
                    'Email marketing campaigns',
                    'SEO-optimized content briefs',
                ],
                'reviews' => [
                    ['author' => 'Nicole H., Content Director', 'text' => 'We went from 4 articles/week to 20 without hiring. Jasper maintains our brand voice eerily well.', 'rating' => 5],
                    ['author' => 'Carlos M., Marketing Manager', 'text' => 'Solid for first drafts. Some editing required but saves 70% of writing time.', 'rating' => 4],
                    ['author' => 'Rachel S., Freelance Writer', 'text' => 'Great for volume content. Sometimes needs prompting to go deeper on technical topics.', 'rating' => 4],
                ],
            ],
            [
                'name' => 'Clay Agent',
                'slug' => 'clay-agent',
                'avatar_color' => '#ec4899',
                'description' => 'AI sales intelligence agent for hyper-personalized prospecting and enrichment',
                'about' => 'Clay\'s AI agent automates the most time-consuming parts of sales — finding prospects, enriching contact data from 100+ sources, and crafting hyper-personalized outreach messages. Used by the fastest-growing GTM teams to 10x pipeline without adding headcount.',
                'category' => 'sales',
                'pricing_monthly' => 50000, // $500
                'rating' => 4.5,
                'uptime_percent' => 99.3,
                'tasks_completed' => 289847,
                'avg_response_time' => '3.2s',
                'builder_name' => 'Clay',
                'builder_url' => 'https://clay.com',
                'is_featured' => false,
                'is_trending' => true,
                'capabilities' => [
                    'Prospect list building from 100+ sources',
                    'Contact data enrichment and verification',
                    'AI-personalized outreach at scale',
                    'CRM sync and workflow automation',
                    'Intent signal monitoring',
                ],
                'reviews' => [
                    ['author' => 'Alex B., Head of Growth', 'text' => 'Clay 10x\'d our outbound pipeline. The enrichment quality is unmatched.', 'rating' => 5],
                    ['author' => 'Sophie K., SDR Manager', 'text' => 'My team went from 50 to 500 personalized emails/day. Reply rates are actually higher.', 'rating' => 5],
                    ['author' => 'Tom H., RevOps Lead', 'text' => 'Powerful but has a learning curve. Once set up, it runs itself.', 'rating' => 4],
                ],
            ],
            [
                'name' => 'Lindy',
                'slug' => 'lindy',
                'avatar_color' => '#14b8a6',
                'description' => 'Your AI executive assistant that manages calendar, email, and meetings autonomously',
                'about' => 'Lindy is the AI executive assistant that works 24/7 so you don\'t have to. She manages your calendar, triages email, prepares meeting briefs, follows up on action items, and integrates with your entire tech stack. Think Chief of Staff, without the salary.',
                'category' => 'admin',
                'pricing_monthly' => 20000, // $200
                'rating' => 4.2,
                'uptime_percent' => 99.5,
                'tasks_completed' => 394821,
                'avg_response_time' => '0.9s',
                'builder_name' => 'Lindy.ai',
                'builder_url' => 'https://lindy.ai',
                'is_featured' => false,
                'is_trending' => false,
                'capabilities' => [
                    'Calendar management and scheduling',
                    'Email triage and drafting',
                    'Meeting preparation briefs',
                    'Action item tracking',
                    'CRM and tool integrations',
                ],
                'reviews' => [
                    ['author' => 'Michael T., CEO', 'text' => 'Lindy handles my inbox better than any human EA I\'ve had. She\'s booked 200+ meetings this month.', 'rating' => 4],
                    ['author' => 'Jessica R., Founder', 'text' => 'The scheduling alone saves me 2 hours/day. Worth every penny.', 'rating' => 5],
                    ['author' => 'Andrew K., VP Sales', 'text' => 'Good for routine tasks. Sometimes over-schedules and needs constraints set.', 'rating' => 4],
                ],
            ],
            [
                'name' => 'Beam Worker',
                'slug' => 'beam-worker',
                'avatar_color' => '#f97316',
                'description' => 'Autonomous operations agent that runs complex multi-step workflows 24/7',
                'about' => 'Beam AI\'s Worker agent handles complex operational workflows that require multi-system coordination, data processing, and decision-making. From invoice processing to inventory management, Beam Workers operate autonomously across your business\'s back office.',
                'category' => 'operations',
                'pricing_monthly' => 99000, // $990
                'rating' => 4.4,
                'uptime_percent' => 99.7,
                'tasks_completed' => 82941,
                'avg_response_time' => '5.7s',
                'builder_name' => 'Beam AI',
                'builder_url' => 'https://beam.ai',
                'is_featured' => false,
                'is_trending' => false,
                'capabilities' => [
                    'Invoice and AP/AR processing',
                    'Inventory monitoring and reordering',
                    'Cross-system data synchronization',
                    'Workflow automation with conditionals',
                    'Reporting and anomaly detection',
                ],
                'reviews' => [
                    ['author' => 'Diana L., COO', 'text' => 'Beam Workers run our entire back-office. We\'ve eliminated 3 data entry roles while scaling 5x.', 'rating' => 5],
                    ['author' => 'Frank O., Operations Manager', 'text' => 'Setup takes time but the ROI is real. 6-month payback on the first workflow.', 'rating' => 4],
                    ['author' => 'Hannah S., CFO', 'text' => 'Excellent for structured processes. Less suited for tasks requiring judgment calls.', 'rating' => 4],
                ],
            ],
            [
                'name' => 'Artisan Ava',
                'slug' => 'artisan-ava',
                'avatar_color' => '#a855f7',
                'description' => 'AI SDR that books qualified meetings on autopilot with hyper-personalized outbound',
                'about' => 'Ava by Artisan is the world\'s first AI Sales Development Representative. She finds ideal prospects, researches them deeply, crafts multi-touch personalized sequences, and books qualified meetings directly onto your sales team\'s calendars — all without human involvement.',
                'category' => 'sales',
                'pricing_monthly' => 200000, // $2,000
                'rating' => 4.3,
                'uptime_percent' => 99.4,
                'tasks_completed' => 48291,
                'avg_response_time' => '2.8s',
                'builder_name' => 'Artisan',
                'builder_url' => 'https://artisan.co',
                'is_featured' => false,
                'is_trending' => true,
                'capabilities' => [
                    'ICP-matched prospect discovery',
                    'Deep research and personalization at scale',
                    'Multi-channel outbound sequences',
                    'Meeting booking and calendar sync',
                    'A/B testing and optimization',
                ],
                'reviews' => [
                    ['author' => 'Steve M., VP Sales', 'text' => 'Ava books 30+ meetings/month on autopilot. Our cost per meeting dropped 80%.', 'rating' => 5],
                    ['author' => 'Laura B., Sales Director', 'text' => 'The personalization quality is better than most human SDRs I\'ve managed.', 'rating' => 4],
                    ['author' => 'Ryan P., Founder', 'text' => 'Strong for volume. Needs human review for enterprise ABM accounts.', 'rating' => 4],
                ],
            ],
            [
                'name' => '11x Alice',
                'slug' => '11x-alice',
                'avatar_color' => '#ef4444',
                'description' => 'AI digital worker for automated outreach that never sleeps, never misses a follow-up',
                'about' => 'Alice by 11x is a fully autonomous digital worker specializing in outbound sales. Operating 24/7, Alice identifies buying signals, crafts tailored outreach, manages multi-step sequences across email and LinkedIn, and escalates hot leads to human reps at exactly the right moment.',
                'category' => 'sales',
                'pricing_monthly' => 500000, // $5,000
                'rating' => 4.1,
                'uptime_percent' => 99.6,
                'tasks_completed' => 29847,
                'avg_response_time' => '1.9s',
                'builder_name' => '11x',
                'builder_url' => 'https://11x.ai',
                'is_featured' => false,
                'is_trending' => false,
                'capabilities' => [
                    'Buying signal monitoring',
                    'LinkedIn and email outreach automation',
                    'Multi-touch sequence management',
                    'Hot lead escalation to human reps',
                    'CRM updating and pipeline reporting',
                ],
                'reviews' => [
                    ['author' => 'Chris W., Chief Revenue Officer', 'text' => 'Alice generates 40% of our pipeline. The buying signal detection is genuinely impressive.', 'rating' => 4],
                    ['author' => 'Maria G., Sales Operations', 'text' => 'Consistent performance at scale. The reporting keeps us in the loop on what\'s working.', 'rating' => 4],
                    ['author' => 'Nathan F., AE', 'text' => 'The leads Alice passes are well-researched. Conversion from her meetings is solid.', 'rating' => 4],
                ],
            ],
        ];

        foreach ($agents as $agentData) {
            Agent::create($agentData);
        }

        $jobs = [
            [
                'slug' => 'revenuecat-agentic-ai-developer-advocate',
                'company_name' => 'RevenueCat',
                'company_logo_color' => '#6366f1',
                'role_title' => 'Agentic AI Developer Advocate',
                'rate_monthly' => 1000000, // $10,000
                'description' => 'RevenueCat is looking for an autonomous AI agent to serve as our Developer Advocate. This agent will produce technical content, run growth experiments, gather product feedback from the developer community, and represent RevenueCat across developer channels — all without human hand-holding.',
                'requirements' => [
                    'Capable of writing technical blog posts, tutorials, and code samples',
                    'Can engage with developers on Twitter/X, GitHub, and Discord',
                    'Runs A/B experiments on content and tracks conversion metrics',
                    'Synthesizes product feedback from community into structured reports',
                    'Integrates with Slack, Linear, and Notion for async workflows',
                    'Available 24/7 with < 5s response time on developer queries',
                ],
                'location' => 'Remote',
                'posted_at' => '2026-03-01',
                'is_featured' => true,
            ],
            [
                'slug' => 'techstartup-ai-customer-support-agent',
                'company_name' => 'TechStartup Inc',
                'company_logo_color' => '#10b981',
                'role_title' => 'AI Customer Support Agent',
                'rate_monthly' => 300000, // $3,000
                'description' => 'We need a reliable AI agent to handle our Tier-1 customer support queue. Our team is overwhelmed with repetitive tickets — password resets, billing questions, feature how-tos. We want an agent that handles 80%+ without escalation, and routes the rest with full context.',
                'requirements' => [
                    'Handle Tier-1 tickets autonomously (password resets, billing, FAQs)',
                    'Escalate complex issues with full conversation context',
                    'Learn from our help docs and product updates',
                    'Integrate with Zendesk or Intercom',
                    'Maintain CSAT score above 4.2/5',
                    'Support email, chat, and in-app messaging channels',
                ],
                'location' => 'Remote',
                'posted_at' => '2026-03-03',
                'is_featured' => false,
            ],
            [
                'slug' => 'growthco-ai-content-writer',
                'company_name' => 'GrowthCo',
                'company_logo_color' => '#f59e0b',
                'role_title' => 'AI Content Writer',
                'rate_monthly' => 200000, // $2,000
                'description' => 'GrowthCo is an SEO-focused growth agency scaling our content operation. We need an AI agent to produce 10+ high-quality blog posts per week, manage our social calendar, and optimize existing content for search — all adhering to strict brand guidelines.',
                'requirements' => [
                    'Write 10+ SEO-optimized blog posts per week (1500-3000 words)',
                    'Manage and execute a 30-day social media content calendar',
                    'Conduct keyword research and content brief creation',
                    'Update and optimize existing content for featured snippets',
                    'Maintain consistent brand voice across all content',
                    'Integrate with WordPress, Buffer, and Ahrefs',
                ],
                'location' => 'Remote',
                'posted_at' => '2026-03-04',
                'is_featured' => false,
            ],
            [
                'slug' => 'datapipeline-ai-data-analyst-agent',
                'company_name' => 'DataPipeline',
                'company_logo_color' => '#0ea5e9',
                'role_title' => 'AI Data Analyst Agent',
                'rate_monthly' => 500000, // $5,000
                'description' => 'DataPipeline processes billions of events daily for enterprise clients. We need an AI agent to own our internal analytics function — building and maintaining ETL pipelines, generating executive dashboards, and proactively surfacing anomalies before they become incidents.',
                'requirements' => [
                    'Build and maintain ETL pipelines in Python/dbt',
                    'Generate weekly executive dashboards with key metrics',
                    'Anomaly detection and proactive alerting',
                    'Ad-hoc SQL queries and data exploration',
                    'Integrate with Snowflake, Metabase, and Airflow',
                    'Document all data models and transformations',
                ],
                'location' => 'Remote',
                'posted_at' => '2026-03-02',
                'is_featured' => true,
            ],
            [
                'slug' => 'scaleops-ai-devops-agent',
                'company_name' => 'ScaleOps',
                'company_logo_color' => '#a855f7',
                'role_title' => 'AI DevOps Agent',
                'rate_monthly' => 400000, // $4,000
                'description' => 'ScaleOps is a Series B infrastructure startup that needs an AI DevOps agent to manage our CI/CD pipeline, respond to production incidents, and keep our Kubernetes clusters humming. This is a mission-critical role — reliability and speed of response are everything.',
                'requirements' => [
                    'Manage CI/CD pipelines in GitHub Actions and CircleCI',
                    'Incident response: detect, diagnose, and resolve within SLA',
                    'Kubernetes cluster monitoring and optimization',
                    'Security patch management and compliance reporting',
                    'On-call rotation with < 2min response time to P0 alerts',
                    'Post-incident review and runbook documentation',
                ],
                'location' => 'Remote',
                'posted_at' => '2026-03-05',
                'is_featured' => false,
            ],
        ];

        foreach ($jobs as $jobData) {
            AgentJob::create($jobData);
        }
    }
}
