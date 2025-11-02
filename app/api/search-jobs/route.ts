import { NextRequest, NextResponse } from 'next/server';

interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  postedDate: string;
  companyDetails: {
    name: string;
    website?: string;
    linkedin?: string;
    industry?: string;
    size?: string;
    description?: string;
  };
  hrContacts: {
    name?: string;
    email?: string;
    phone?: string;
    linkedin?: string;
    role?: string;
  }[];
  requirements: string[];
  benefits?: string[];
}

// Mock job database with realistic data
const generateJobListings = (jobProfile: string, location: string): JobListing[] => {
  const normalizedProfile = jobProfile.toLowerCase();
  const normalizedLocation = location.toLowerCase();

  // Sample companies with HR details
  const companies = [
    {
      name: 'TechCorp India',
      website: 'https://techcorpindia.com',
      linkedin: 'https://linkedin.com/company/techcorp-india',
      industry: 'Information Technology',
      size: '1000-5000 employees',
      description: 'Leading IT services and consulting company specializing in digital transformation.',
      hrContacts: [
        {
          name: 'Priya Sharma',
          email: 'priya.sharma@techcorpindia.com',
          phone: '+91-22-1234-5678',
          linkedin: 'https://linkedin.com/in/priyasharma-hr',
          role: 'HR Manager - Technology Recruitment'
        },
        {
          name: 'Rahul Verma',
          email: 'rahul.verma@techcorpindia.com',
          linkedin: 'https://linkedin.com/in/rahulverma-talent',
          role: 'Senior Talent Acquisition Specialist'
        }
      ]
    },
    {
      name: 'Infosys',
      website: 'https://www.infosys.com',
      linkedin: 'https://linkedin.com/company/infosys',
      industry: 'IT Services & Consulting',
      size: '100000+ employees',
      description: 'Global leader in next-generation digital services and consulting.',
      hrContacts: [
        {
          name: 'Anita Desai',
          email: 'anita.desai@infosys.com',
          phone: '+91-80-2852-0261',
          linkedin: 'https://linkedin.com/in/anitadesai-infosys',
          role: 'Lead - Campus Recruitment'
        }
      ]
    },
    {
      name: 'Wipro',
      website: 'https://www.wipro.com',
      linkedin: 'https://linkedin.com/company/wipro',
      industry: 'IT Services',
      size: '50000-100000 employees',
      description: 'A leading global information technology, consulting and business process services company.',
      hrContacts: [
        {
          name: 'Sanjay Kumar',
          email: 'sanjay.kumar@wipro.com',
          phone: '+91-80-4672-4000',
          linkedin: 'https://linkedin.com/in/sanjaykumar-wipro',
          role: 'Senior Manager - Talent Acquisition'
        }
      ]
    },
    {
      name: 'Amazon India',
      website: 'https://amazon.jobs',
      linkedin: 'https://linkedin.com/company/amazon',
      industry: 'E-commerce & Technology',
      size: '50000+ employees in India',
      description: 'World\'s largest online retailer and cloud computing services provider.',
      hrContacts: [
        {
          name: 'Meera Reddy',
          email: 'meera.reddy@amazon.com',
          linkedin: 'https://linkedin.com/in/meerareddy-amazon',
          role: 'Technical Recruiter'
        }
      ]
    },
    {
      name: 'Tata Consultancy Services',
      website: 'https://www.tcs.com',
      linkedin: 'https://linkedin.com/company/tcs',
      industry: 'IT Services & Consulting',
      size: '100000+ employees',
      description: 'Part of the Tata Group, TCS is one of the world\'s leading IT services companies.',
      hrContacts: [
        {
          name: 'Deepak Malhotra',
          email: 'deepak.malhotra@tcs.com',
          phone: '+91-22-6778-9595',
          linkedin: 'https://linkedin.com/in/deepakmalhotra-tcs',
          role: 'Head - Campus Recruitment (West Zone)'
        },
        {
          name: 'Kavita Singh',
          email: 'kavita.singh@tcs.com',
          linkedin: 'https://linkedin.com/in/kavitasingh-tcs',
          role: 'Talent Acquisition Lead'
        }
      ]
    },
    {
      name: 'Flipkart',
      website: 'https://www.flipkartcareers.com',
      linkedin: 'https://linkedin.com/company/flipkart',
      industry: 'E-commerce',
      size: '10000-50000 employees',
      description: 'India\'s leading e-commerce marketplace with a focus on technology and innovation.',
      hrContacts: [
        {
          name: 'Neha Gupta',
          email: 'neha.gupta@flipkart.com',
          linkedin: 'https://linkedin.com/in/nehagupta-flipkart',
          role: 'Senior HR Business Partner'
        }
      ]
    },
    {
      name: 'Accenture India',
      website: 'https://www.accenture.com/in-en',
      linkedin: 'https://linkedin.com/company/accenture',
      industry: 'Professional Services',
      size: '100000+ employees in India',
      description: 'Global professional services company with leading capabilities in digital, cloud and security.',
      hrContacts: [
        {
          name: 'Rajesh Iyer',
          email: 'rajesh.iyer@accenture.com',
          phone: '+91-124-462-2000',
          linkedin: 'https://linkedin.com/in/rajeshiyer-accenture',
          role: 'Recruitment Manager'
        }
      ]
    },
    {
      name: 'HCL Technologies',
      website: 'https://www.hcltech.com',
      linkedin: 'https://linkedin.com/company/hcl-technologies',
      industry: 'IT Services',
      size: '50000-100000 employees',
      description: 'Leading global technology company helping enterprises reimagine their businesses for the digital age.',
      hrContacts: [
        {
          name: 'Pooja Nair',
          email: 'pooja.nair@hcl.com',
          phone: '+91-120-438-2000',
          linkedin: 'https://linkedin.com/in/poojanair-hcl',
          role: 'Assistant Manager - Talent Acquisition'
        }
      ]
    }
  ];

  const jobTitles = [
    'Software Engineer',
    'Senior Software Engineer',
    'Full Stack Developer',
    'Backend Developer',
    'Frontend Developer',
    'DevOps Engineer',
    'Data Scientist',
    'Product Manager',
    'Business Analyst',
    'Quality Assurance Engineer',
    'Machine Learning Engineer',
    'Cloud Architect',
    'UI/UX Designer',
    'Technical Lead',
    'Project Manager'
  ];

  const locations = [
    'Mumbai, Maharashtra',
    'Bangalore, Karnataka',
    'Delhi NCR, Delhi',
    'Hyderabad, Telangana',
    'Pune, Maharashtra',
    'Chennai, Tamil Nadu',
    'Kolkata, West Bengal',
    'Gurgaon, Haryana',
    'Noida, Uttar Pradesh'
  ];

  const requirements = {
    software: [
      'Bachelor\'s degree in Computer Science or related field',
      '3+ years of experience in software development',
      'Proficiency in Java, Python, or JavaScript',
      'Experience with cloud platforms (AWS, Azure, GCP)',
      'Strong problem-solving and analytical skills',
      'Excellent communication skills'
    ],
    data: [
      'Master\'s degree in Data Science, Statistics, or related field',
      'Experience with Python, R, and SQL',
      'Knowledge of machine learning frameworks (TensorFlow, PyTorch)',
      'Strong statistical analysis skills',
      'Experience with big data technologies',
      'Ability to communicate insights to stakeholders'
    ],
    product: [
      'MBA or equivalent degree preferred',
      '5+ years of product management experience',
      'Experience with Agile methodologies',
      'Strong analytical and strategic thinking',
      'Excellent stakeholder management',
      'Technical background is a plus'
    ],
    general: [
      'Relevant degree or equivalent experience',
      'Strong analytical and problem-solving skills',
      'Excellent communication abilities',
      'Team player with leadership qualities',
      'Adaptable to fast-paced environment'
    ]
  };

  const benefits = [
    'Competitive salary and performance bonuses',
    'Health insurance for employee and family',
    'Professional development opportunities',
    'Flexible work arrangements',
    'Paid time off and holidays',
    'Employee stock options',
    'Wellness programs',
    'Modern office facilities'
  ];

  // Generate relevant jobs based on search criteria
  const jobs: JobListing[] = [];

  // Select companies based on search
  let selectedCompanies = companies;

  // Filter by location if specified
  let selectedLocations = locations;
  if (normalizedLocation && normalizedLocation !== 'india') {
    selectedLocations = locations.filter(loc =>
      loc.toLowerCase().includes(normalizedLocation) ||
      normalizedLocation.includes(loc.toLowerCase().split(',')[0].toLowerCase())
    );
    if (selectedLocations.length === 0) {
      selectedLocations = locations; // Fallback to all locations
    }
  }

  // Generate 5-8 job listings
  const numJobs = Math.floor(Math.random() * 4) + 5;

  for (let i = 0; i < numJobs && i < selectedCompanies.length; i++) {
    const company = selectedCompanies[i];

    // Find matching job title
    let jobTitle = jobTitles.find(title =>
      title.toLowerCase().includes(normalizedProfile) ||
      normalizedProfile.includes(title.toLowerCase())
    );

    if (!jobTitle) {
      // Use a default title related to the profile
      jobTitle = normalizedProfile.split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    }

    const location = selectedLocations[i % selectedLocations.length];

    // Determine requirements based on job type
    let selectedRequirements = requirements.general;
    if (normalizedProfile.includes('software') || normalizedProfile.includes('developer') || normalizedProfile.includes('engineer')) {
      selectedRequirements = requirements.software;
    } else if (normalizedProfile.includes('data') || normalizedProfile.includes('analyst')) {
      selectedRequirements = requirements.data;
    } else if (normalizedProfile.includes('product') || normalizedProfile.includes('manager')) {
      selectedRequirements = requirements.product;
    }

    const daysAgo = Math.floor(Math.random() * 14) + 1;
    const postedDate = daysAgo === 1 ? '1 day ago' : `${daysAgo} days ago`;

    jobs.push({
      id: `job-${i + 1}-${Date.now()}`,
      title: jobTitle,
      company: company.name,
      location: location,
      description: `We are seeking a talented ${jobTitle} to join our team in ${location}. This is an exciting opportunity to work on cutting-edge projects and contribute to our company's growth. You will collaborate with cross-functional teams to deliver high-quality solutions that impact millions of users.`,
      postedDate: postedDate,
      companyDetails: {
        name: company.name,
        website: company.website,
        linkedin: company.linkedin,
        industry: company.industry,
        size: company.size,
        description: company.description
      },
      hrContacts: company.hrContacts,
      requirements: selectedRequirements.slice(0, Math.floor(Math.random() * 2) + 4),
      benefits: benefits.slice(0, Math.floor(Math.random() * 3) + 5)
    });
  }

  return jobs;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jobProfile, location = 'India' } = body;

    if (!jobProfile) {
      return NextResponse.json(
        { error: 'Job profile is required' },
        { status: 400 }
      );
    }

    // Simulate API delay for realistic experience
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate job listings
    const jobs = generateJobListings(jobProfile, location);

    return NextResponse.json({
      jobs,
      searchQuery: {
        jobProfile,
        location
      }
    });
  } catch (error) {
    console.error('Error searching jobs:', error);
    return NextResponse.json(
      { error: 'Failed to search jobs' },
      { status: 500 }
    );
  }
}
