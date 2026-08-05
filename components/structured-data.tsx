export function StructuredData() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Madineni Hema Varshini',
    url: 'https://hemavarshini.dev',
    image: 'https://hemavarshini.dev/hemavarshini.png',
    sameAs: [
      'https://www.linkedin.com/in/madineni-hema-varshini-a337a12b3/',
      'https://github.com/klu2300032719',
    ],
    email: 'hemavarshiniramesh2005@gmail.com',
    jobTitle: 'Software Development Engineer',
    worksFor: {
      '@type': 'Organization',
      name: 'APAIMS 2.0 Project / Vassar Labs',
    },
    education: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'B.Tech Computer Science and Engineering',
        educationalLevel: 'Bachelors',
        credentialCategory: 'degree',
        recognizedBy: {
          '@type': 'EducationalOrganization',
          name: 'Koneru Lakshmaiah Education Foundation (KL University)',
        },
        dateEarned: '2027',
      },
    ],
    knowsAbout: [
      'Java',
      'Spring Boot',
      'React',
      'Node.js',
      'Python',
      'AWS',
      'Docker',
      'Kubernetes',
      'DevOps',
      'Full Stack Development',
      'REST APIs',
      'Microservices',
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'AWS Certified Cloud Practitioner',
        credentialCategory: 'certificate',
        issuedBy: {
          '@type': 'Organization',
          name: 'Amazon Web Services',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'AWS Certified Developer - Associate (DVA-C02)',
        credentialCategory: 'certificate',
        issuedBy: {
          '@type': 'Organization',
          name: 'Amazon Web Services',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Microsoft Azure Fundamentals (AZ-900)',
        credentialCategory: 'certificate',
        issuedBy: {
          '@type': 'Organization',
          name: 'Microsoft',
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  )
}
