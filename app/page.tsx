'use client';

import { useState } from 'react';
import { Search, MapPin, Briefcase, Building2, Mail, Phone, Linkedin, Globe, Users, Calendar } from 'lucide-react';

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

export default function Home() {
  const [jobProfile, setJobProfile] = useState('');
  const [location, setLocation] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<JobListing[]>([]);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!jobProfile.trim()) {
      setError('Please enter a job profile');
      return;
    }

    setSearching(true);
    setError('');
    setResults([]);

    try {
      const response = await fetch('/api/search-jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobProfile,
          location: location || 'India',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to search jobs');
      }

      setResults(data.jobs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Job Search Agent
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Find HR contacts and company details for job openings worldwide
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="space-y-6">
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Job Profile *
                </label>
                <input
                  type="text"
                  value={jobProfile}
                  onChange={(e) => setJobProfile(e.target.value)}
                  placeholder="e.g., Software Engineer, Product Manager, Data Analyst"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>

              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Mumbai, Delhi, Bangalore, or leave blank for all India"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>

              <button
                onClick={handleSearch}
                disabled={searching}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2 shadow-lg"
              >
                <Search className="w-5 h-5" />
                <span>{searching ? 'Searching...' : 'Search Jobs'}</span>
              </button>
            </div>

            {error && (
              <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        {results.length > 0 && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
              Found {results.length} Job{results.length !== 1 ? 's' : ''}
            </h2>

            <div className="space-y-6">
              {results.map((job) => (
                <div
                  key={job.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                >
                  {/* Job Header */}
                  <div className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-300">
                      <span className="flex items-center">
                        <Building2 className="w-4 h-4 mr-2" />
                        {job.company}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {job.location}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {job.postedDate}
                      </span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Left Column */}
                    <div className="space-y-6">
                      {/* Company Details */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                          <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                          Company Details
                        </h4>
                        <div className="space-y-2 text-gray-700 dark:text-gray-300">
                          {job.companyDetails.industry && (
                            <p className="flex items-start">
                              <span className="font-medium mr-2">Industry:</span>
                              {job.companyDetails.industry}
                            </p>
                          )}
                          {job.companyDetails.size && (
                            <p className="flex items-center">
                              <Users className="w-4 h-4 mr-2" />
                              {job.companyDetails.size}
                            </p>
                          )}
                          {job.companyDetails.website && (
                            <a
                              href={job.companyDetails.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400"
                            >
                              <Globe className="w-4 h-4 mr-2" />
                              {job.companyDetails.website}
                            </a>
                          )}
                          {job.companyDetails.linkedin && (
                            <a
                              href={job.companyDetails.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400"
                            >
                              <Linkedin className="w-4 h-4 mr-2" />
                              LinkedIn Profile
                            </a>
                          )}
                          {job.companyDetails.description && (
                            <p className="text-sm mt-2">{job.companyDetails.description}</p>
                          )}
                        </div>
                      </div>

                      {/* Job Description */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                          Description
                        </h4>
                        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                          {job.description}
                        </p>
                      </div>

                      {/* Requirements */}
                      {job.requirements.length > 0 && (
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                            Requirements
                          </h4>
                          <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                            {job.requirements.map((req, idx) => (
                              <li key={idx}>{req}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                      {/* HR Contacts */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                          <Users className="w-5 h-5 mr-2 text-purple-600" />
                          HR Contacts
                        </h4>
                        {job.hrContacts.length > 0 ? (
                          <div className="space-y-4">
                            {job.hrContacts.map((contact, idx) => (
                              <div
                                key={idx}
                                className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4"
                              >
                                {contact.name && (
                                  <p className="font-semibold text-gray-900 dark:text-white mb-2">
                                    {contact.name}
                                  </p>
                                )}
                                {contact.role && (
                                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                                    {contact.role}
                                  </p>
                                )}
                                <div className="space-y-1 text-sm">
                                  {contact.email && (
                                    <a
                                      href={`mailto:${contact.email}`}
                                      className="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400"
                                    >
                                      <Mail className="w-4 h-4 mr-2" />
                                      {contact.email}
                                    </a>
                                  )}
                                  {contact.phone && (
                                    <a
                                      href={`tel:${contact.phone}`}
                                      className="flex items-center text-gray-700 dark:text-gray-300"
                                    >
                                      <Phone className="w-4 h-4 mr-2" />
                                      {contact.phone}
                                    </a>
                                  )}
                                  {contact.linkedin && (
                                    <a
                                      href={contact.linkedin}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400"
                                    >
                                      <Linkedin className="w-4 h-4 mr-2" />
                                      LinkedIn
                                    </a>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 dark:text-gray-400 text-sm">
                            Contact information not available. Check company website or LinkedIn.
                          </p>
                        )}
                      </div>

                      {/* Benefits */}
                      {job.benefits && job.benefits.length > 0 && (
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                            Benefits
                          </h4>
                          <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 text-sm">
                            {job.benefits.map((benefit, idx) => (
                              <li key={idx}>{benefit}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {searching && (
          <div className="max-w-6xl mx-auto text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Searching for jobs and gathering HR information...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
