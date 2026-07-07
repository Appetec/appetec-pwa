import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-offwhite">
      {/* Hero Section */}
      <section className="bg-primary text-white rounded-b-[40px]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-heading-1 text-white mb-6">
              Welcome to <span className="text-camel">Appetec</span>
            </h1>
            <p className="text-body-large text-white/80 mb-8 leading-loose">
              Your comprehensive health and wellness companion. Track your nutrition, monitor your mood,
              manage your sleep, and achieve your wellness goals all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/terms" className="btn-outline">
                View Terms & Conditions
              </Link>
              <Link to="/privacy" className="btn-outline">
                Privacy Policy
              </Link>
              <Link to="/account-deletion" className="btn-outline">
                Delete Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <h2 className="text-heading-2 text-center text-primary mb-12">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="card">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-heading-4 text-primary mb-3">Nutrition Tracking</h3>
            <p className="text-body-regular text-gray-600">
              Log your meals, track nutrients, and monitor your daily intake to maintain a balanced diet.
              Powered by the{" "}
              <a
                href="https://platform.fatsecret.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-camel hover:underline"
              >
                FatSecret
              </a>{" "}
              database for accurate nutrition values, with a built-in{" "}
              <span className="font-semibold text-camel">
                camera meal logging
              </span>{" "}
              system to capture meals in a snap.
            </p>
          </div>

          <div className="card">
            <div className="w-16 h-16 bg-camel rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-heading-4 text-primary mb-3">Mood Monitoring</h3>
            <p className="text-body-regular text-gray-600">
              Record and analyze your daily mood patterns to better understand your emotional well-being.
              Spot trends over time, connect your mood to habits and meals, and gain meaningful insights
              that help you feel your best every single day.
            </p>
          </div>

          <div className="card">
            <div className="w-16 h-16 bg-teal rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </div>
            <h3 className="text-heading-4 text-primary mb-3">Sleep Tracking</h3>
            <p className="text-body-regular text-gray-600">
              Monitor your sleep patterns and improve your sleep quality with detailed insights.
              Track how long and how well you rest each night, understand what affects your sleep,
              and build healthier bedtime routines for more energized mornings.
            </p>
          </div>

          <div className="card">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-heading-4 text-primary mb-3">Activity Tracking</h3>
            <p className="text-body-regular text-gray-600">
              Keep track of your daily activities and maintain an active, energetic lifestyle.
              Log your workouts and movement, monitor your progress toward daily goals, and stay
              motivated with a clear view of how active you are throughout the week.
            </p>
          </div>

          <div className="card">
            <div className="w-16 h-16 bg-camel rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="text-heading-4 text-primary mb-3">Weight Management</h3>
            <p className="text-body-regular text-gray-600">
              Set personalized goals, track your progress, and achieve your weight management objectives.
              Record your weight over time, visualize your trends with easy-to-read charts, and stay on
              course with gentle reminders that keep you accountable and motivated.
            </p>
          </div>

          <div className="card">
            <div className="w-16 h-16 bg-teal rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-heading-4 text-primary mb-3">Recipe Library</h3>
            <p className="text-body-regular text-gray-600">
              Access a curated collection of healthy recipes to support your nutrition goals.
              Discover meals for every taste and dietary need, see full nutrition details for each dish,
              and find fresh inspiration to make eating well simple and enjoyable.
            </p>
          </div>

          <div className="card">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-heading-4 text-primary mb-3">Content Library</h3>
            <p className="text-body-regular text-gray-600">
              Access comprehensive educational resources including General Wellness, Behavioral Skills,
              Hunger Management, and Stress Management content. Learn proven techniques at your own pace,
              build lasting healthy habits, and understand the science behind a balanced lifestyle.
            </p>
          </div>

          <div className="card">
            <div className="w-16 h-16 bg-camel rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 01-9 9c-1.6 0-3.1-.42-4.4-1.15L3 21l1.15-4.6A8.96 8.96 0 013 12a9 9 0 1118 0z" />
              </svg>
            </div>
            <h3 className="text-heading-4 text-primary mb-3">Niya — AI Assistant</h3>
            <p className="text-body-regular text-gray-600">
              Chat with Niya, your AI health assistant, for personalized wellness guidance anytime.
              Ask questions about nutrition, habits, and your lifestyle, get instant friendly answers,
              and receive tailored tips that help you stay on track toward your goals.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-primary rounded-3xl p-8 md:p-12 text-center text-white">
          <h2 className="text-heading-2 mb-4">Ready to Get Started?</h2>
          <p className="text-body-large mb-8 opacity-90 max-w-2xl mx-auto">
            Download the Appetec mobile app to start your wellness journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Google Play Button */}
            <a
              href="https://play.google.com/store/apps/details?id=com.appetec.app"
              target="_blank"
              rel="noopener noreferrer"
              className="app-store-button"
            >
              <div className="flex items-center space-x-3 px-5 py-3">
                {/* Google Play Icon */}
                <img
                  src="/assets/google-play.png"
                  alt="Google Play"
                  className="w-10 h-10 object-contain flex-shrink-0"
                />
                <div className="text-left">
                  <div className="text-[10px] font-medium opacity-90 leading-tight">Download on the</div>
                  <div className="text-base font-bold leading-tight">Google Play</div>
                </div>
              </div>
            </a>

            {/* App Store Button */}
            <a
              href="https://apps.apple.com/us/app/appetec-health/id6746334015"
              className="app-store-button"
              target='blank'
            >
              <div className="flex items-center space-x-3 px-5 py-3">
                {/* App Store Icon */}
                <img
                  src="/assets/apple_white.png"
                  alt="App Store"
                  className="w-10 h-10 object-contain flex-shrink-0"
                />
                <div className="text-left">
                  <div className="text-[10px] font-medium opacity-90 leading-tight">Download on the</div>
                  <div className="text-base font-bold leading-tight">App Store</div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
