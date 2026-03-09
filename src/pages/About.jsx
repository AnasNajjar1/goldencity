import { motion } from "framer-motion";
import {
  FiUsers,
  FiDollarSign,
  FiGlobe,
  FiShield,
  FiBriefcase,
  FiAward,
} from "react-icons/fi";
import { FaBitcoin, FaEthereum, FaHandshake } from "react-icons/fa";
import { SiChainlink } from "react-icons/si";
import MehdiRezakhani_Pic from "../assets/MehdiRezakhani2.jpeg";
import CountUp from "../components/CountUp";

function About() {
  const stats = [
    {
      value: 250,
      prefix: "$",
      suffix: "M+",
      label: "Property Transactions",
      icon: FiDollarSign,
    },
    {
      value: 15000,
      suffix: "+",
      label: "Active Investors",
      icon: FiUsers,
    },
    {
      value: 45,
      suffix: "+",
      label: "Countries Served",
      icon: FiGlobe,
    },
    {
      value: 100,
      suffix: "%",
      label: "Secure Transactions",
      icon: FiShield,
    },
  ];

  const team = [
    {
      name: "Julien C.",
      role: "CEO & Founder",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi amet debiti",
    },
    {
      name: "Roman Cole",
      role: "CTO",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi amet debiti",
    },
    {
      name: "Mehdi Rezakhani",
      role: "Web & Mobile Developer",
      image: MehdiRezakhani_Pic,
      bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi amet debiti",
    },
    {
      name: "Yuliia Kryvobok",
      role: "Software Engineer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi amet debiti",
    },
  ];

  const partners = [
    { name: "Bitcoin", icon: FaBitcoin, color: "text-orange-500" },
    { name: "Ethereum", icon: FaEthereum, color: "text-purple-500" },
    { name: "Chainlink", icon: SiChainlink, color: "text-blue-500" },
  ];

  return (
    <div className="min-h-screen section-shell">

      {/* HERO */}
      <section className="relative bg-secondary-900 text-white py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold mb-6">
              Revolutionizing Real Estate Investment
            </h1>

            <p className="text-xl text-secondary-200">
              We're bridging the gap between traditional real estate and
              cryptocurrency, making property investment accessible, secure,
              and transparent through blockchain technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16">
        <div className="container">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6 text-center shadow-md hover:shadow-xl transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary-600" />

                <div className="text-3xl font-bold mb-2">
                  {stat.prefix}
                  <CountUp end={stat.value} />
                  {stat.suffix}
                </div>

                <div className="text-soft">{stat.label}</div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-16 surface">
        <div className="container">

          <div className="max-w-2xl lg:max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>

            <p className="text-lg text-soft">
              To democratize real estate investment by leveraging blockchain
              technology, making property ownership accessible to investors
              worldwide through fractional ownership and cryptocurrency
              transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="text-center">
              <div className="bg-primary-50 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <FaHandshake className="w-8 h-8 text-primary-600" />
              </div>

              <h3 className="text-xl font-semibold mb-4">Accessibility</h3>

              <p className="text-soft">
                Making real estate investment available to everyone through
                fractional ownership and cryptocurrency payments.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-50 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <FiShield className="w-8 h-8 text-primary-600" />
              </div>

              <h3 className="text-xl font-semibold mb-4">Security</h3>

              <p className="text-soft">
                Ensuring secure transactions through blockchain technology and
                smart contracts.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-50 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <FiGlobe className="w-8 h-8 text-primary-600" />
              </div>

              <h3 className="text-xl font-semibold mb-4">Global Reach</h3>

              <p className="text-soft">
                Connecting property investors and opportunities worldwide
                through our platform.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-16">
        <div className="container">

          <h2 className="text-3xl font-bold text-center mb-12">
            Our Leadership Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02 }}
                viewport={{ once: true }}
                className="card rounded-2xl overflow-hidden"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {member.name}
                  </h3>

                  <p className="text-primary-600 font-medium mb-4">
                    {member.role}
                  </p>

                  <p className="text-soft text-sm">
                    {member.bio}
                  </p>
                </div>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* CRYPTO */}
      <section className="py-16 surface">
        <div className="container">

          <h2 className="text-3xl font-bold text-center mb-12">
            Supported Cryptocurrencies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">

            {partners.map((partner, index) => (
              <div key={index} className="text-center">

                <partner.icon
                  className={`w-16 h-16 mx-auto mb-4 ${partner.color}`}
                />

                <h3 className="text-xl font-semibold">
                  {partner.name}
                </h3>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="py-16">
        <div className="container">

          <h2 className="text-3xl font-bold text-center mb-12">
            Recognition & Achievements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">

            <div className="card p-6 text-center shadow-md hover:shadow-xl transition-all duration-300">
              <FiAward className="w-12 h-12 mx-auto mb-4 text-primary-600" />

              <h3 className="text-xl font-semibold mb-2">
                Best Blockchain Innovation
              </h3>

              <p className="text-soft">
                Real Estate Tech Awards 2024
              </p>
            </div>

            <div className="card p-6 text-center shadow-md hover:shadow-xl transition-all duration-300">
              <FiBriefcase className="w-12 h-12 mx-auto mb-4 text-primary-600" />

              <h3 className="text-xl font-semibold mb-2">
                Fastest Growing PropTech
              </h3>

              <p className="text-soft">
                Forbes Innovation 2024
              </p>
            </div>

            <div className="card p-6 text-center shadow-md hover:shadow-xl transition-all duration-300">
              <FiShield className="w-12 h-12 mx-auto mb-4 text-primary-600" />

              <h3 className="text-xl font-semibold mb-2">
                Most Secure Platform
              </h3>

              <p className="text-soft">
                Blockchain Security Excellence 2024
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

export default About;