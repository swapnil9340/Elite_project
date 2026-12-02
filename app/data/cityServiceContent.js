// City/service page copy must describe only what the business can substantiate.
// Do not generate fabricated testimonials, prices, local venue claims, or verification promises.
export function buildPageContent(city, service) {
  const cityName = city.name;
  const serviceName = service.name;
  const intro = `This page explains the ${serviceName.toLowerCase()} information published for ${cityName}, ${city.state}. Contact Safe Companion India to ask whether this category is currently available in your area, what the current terms are, and what information is required before making a decision. Availability, pricing, and arrangements must be confirmed directly; this page does not guarantee a booking.`;
  const whyUs = `Before proceeding with any companion arrangement in ${cityName}, ask for clear details about the service, the identity and age-verification process, the total cost, cancellation terms, and the meeting arrangements. Do not rely on claims that cannot be independently checked. You should be free to decline or stop an arrangement at any time.`;
  const pricing = `There is no fixed price published here. Contact the team for a current written quote for ${serviceName.toLowerCase()} in ${cityName}. Confirm the full amount, what is included, any travel or venue costs, payment timing, and the cancellation or refund policy before agreeing. Do not send an advance payment unless you have independently verified the recipient and terms.`;
  const booking = `To make an enquiry, use the contact details on this website and mention ${cityName}, your preferred date, and the type of companionship you are asking about. Ask the team to confirm current availability, eligibility requirements, the full price, and the terms in writing. Do not share sensitive identity or financial information until you are satisfied that the request is legitimate.`;
  const safety = `For a first meeting in ${cityName}, choose a public place, arrange your own transport, tell someone you trust where you will be, and keep your phone accessible. Verify the other person's identity in a way that feels appropriate, agree on boundaries in advance, and do not proceed if you feel pressured. Both adults must give freely informed consent, and either person can withdraw consent at any time.`;
  return {
    profile: { nick: cityName, areas: [], hotels: [], landmarks: [] },
    intro, whyUs, pricing, booking, safety, testimonials: [],
  };
}
