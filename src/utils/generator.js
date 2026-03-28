const industries = [
  "EdTech", "FinTech", "HealthTech", "AgriTech", "CleanTech",
  "LegalTech", "HRTech", "PropTech", "FoodTech", "TravelTech",
  "SportsTech", "RetailTech", "LogisticsTech", "CyberSecurity", "BioTech"
]

const problems = [
  "lack of personalization", "poor accessibility", "high operational costs",
  "data fragmentation", "low user engagement", "manual inefficiencies",
  "lack of transparency", "limited financial inclusion", "poor mental health support",
  "supply chain waste", "skill gap in workforce", "lack of affordable housing",
  "inadequate preventive care", "energy inefficiency", "slow legal processes"
]

const audiences = [
  "college students", "rural entrepreneurs", "working parents", "senior citizens",
  "small business owners", "freelancers", "healthcare workers", "gig economy workers",
  "first-time homebuyers", "underprivileged youth", "remote teams", "micro-investors",
  "local farmers", "early-stage startups", "migrant workers"
]

const revenueModels = [
  "subscription-based", "freemium", "marketplace commission", "pay-per-use",
  "B2B SaaS", "ad-supported", "licensing", "data monetization",
  "white-labeling", "outcome-based pricing"
]

const adjectives = [
  "AI-powered", "blockchain-enabled", "community-driven", "data-driven",
  "mobile-first", "IoT-integrated", "voice-enabled", "AR-enhanced",
  "gamified", "hyper-local"
]

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateStartupIdea() {
  const adj = rand(adjectives)
  const industry = rand(industries)
  const problem = rand(problems)
  const audience = rand(audiences)
  const revenue = rand(revenueModels)

  const valuationCr = Math.floor(Math.random() * 451 + 50)
  const prob = Math.floor(Math.random() * 55 + 20)
  const marketCr = Math.floor(valuationCr * (Math.random() * 12 + 8))
  const id = Date.now().toString(36).slice(-4).toUpperCase()

  const title = `A ${adj} ${industry} platform solving ${problem} for ${audience} using a ${revenue} model.`

  return { title, adj, industry, problem, audience, revenue, valuationCr, prob, marketCr, id }
}

export function formatINR(crores) {
  if (crores >= 100) {
    return `₹${(crores / 100).toFixed(1)}K Cr`
  }
  return `₹${Math.round(crores)} Cr`
}
