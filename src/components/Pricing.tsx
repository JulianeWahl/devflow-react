import { Check, Star } from "lucide-react";
import { useEffect, useState } from "react";

const plans = [
 {
    name: "Starter",
    price: "29.99",
    description: "Perfect for individuals and small teams",
    features: [
        "Up to 5 team members",
        "10 GB of storage",
        "Basic analytics",
        "Email support",
        "API access",
        "Mobile app",
    ],
    mostPopular: false,
 },   
 {
    name: "Professional",
    price: "79.99",
    description: "Best for growing businesses",
    features: [
        "Up to 25 team members",
        "100 GB of storage",
        "Advanced analytics",
        "Priority support",
        "API access",
        "Mobile app",
        "Custom integrations",
        "Advanced security",
    ],
    mostPopular: true,
 },
 {
    name: "Enterprise",
    price: "199.99",
    description: "For large organizations with advanced needs",
    features: [
        "Unlimited team members",
        "Unlimited storage",
        "Enterprise analytics",
        "24/7 phone support",
        "API access",
        "Mobile app",
        "Custom integrations",
        "Advanced security",
        "Dedicated account manager",
        "Custom SLA",
    ],
    mostPopular: false,
 },
];

export default function Pricing() {

 const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

 useEffect(() => {
   function handleMouseMove(e: MouseEvent) {
     setMousePosition({
       x: e.clientX,
       y: e.clientY,
     });
   }

   window.addEventListener("mousemove", handleMouseMove);

   return () => window.removeEventListener("mousemove", handleMouseMove);
 }, []);

 return (
  <section
   id="pricing"
   className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
  >
   <div
    className="absolute inset-0 opacity-30"
    style={{
     background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.18), transparent 40%)`,
    }}
   />
   <div className="absolute top-20 left-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl animate-pulse" />

   <div className="absolute bottom-20 right-10 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

   <div className="relative max-w-7xl mx-auto">

    <div className="text-center mb-12 sm:mb-16 lg:mb-20">

     <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
      <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
       Simple, Transparent
      </span>

      <br />

      <span className="bg-gradient-to-b from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
       Pricing Plans
      </span>
     </h2>

     <p className="text-gray-400 text-xl sm:text-lg max-w-2xl mx-auto">
      Choose the perfect plan for your needs. All plans include a 14-day free trial.
     </p>

    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-6">

     {plans.map((plan, key) => (

      <div
       key={key}
       className={`relative bg-white/5 backdrop-blur-xl border rounded-xl sm:rounded-2xl p-6 sm:p-8 transition-all duration-300 overflow-visible group flex flex-col h-full ${
        plan.mostPopular
         ? "border-violet-500 shadow-2xl shadow-violet-500/20 lg:scale-105"
         : "border-white/10 hover:border-violet-400/40"
       }`}
      >

       <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-lg" />

       {plan.mostPopular && ( 
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
         <div className="flex items-center space-x-1 px-4 py-1.5 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-full text-sm font-semibold shadow-lg">
          <Star className="w-3 h-3 fill-white" />
          <span>Most Popular</span>
         </div>
        </div>
       )}

       <div className="text-center mb-6 sm:mb-8">

        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
         {plan.name}
        </h3>

        <p className="text-gray-400 text-sm mb-4">
         {plan.description}
        </p>

        <div className="flex items-baseline justify-center">
         <span className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
          ${plan.price}
         </span>

         <span className="text-gray-400 ml-2">
          /month
         </span>
        </div>

       </div>

       <ul className="space-y-4 mb-8">

        {plan.features.map((feature, featureKey) => (

         <li key={featureKey} className="flex items-start space-x-3">

          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-violet-500/20 flex items-center justify-center mt-0.5">
           <Check className="w-3 h-3 text-violet-400" />
          </div>

          <span className="text-gray-300">
           {feature}
          </span>

         </li>

        ))}

       </ul>

       <button
        className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 mt-auto hover:scale-105 cursor-pointer ${
         plan.mostPopular
          ? "bg-gradient-to-b from-violet-500 to-fuchsia-500"
          : "bg-white/5 border border-white/10 hover:bg-white/10"
        }`}
       >
        Get Started
       </button>

      </div>

     ))}

    </div>

    <div className="mt-12 text-center">

     <p className="text-gray-400 text-xl">
      Need a custom plan?{" "}
      <a href="#" className="text-violet-400 hover:text-violet-300">
       Contact our sales team
      </a>
     </p>

    </div>

   </div>
  </section>
 );
}