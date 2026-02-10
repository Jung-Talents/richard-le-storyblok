require("dotenv").config({ path: ".env.local" });

const https = require("https");

const STORYBLOK_TOKEN =
  process.env.NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN;
const SPACE_ID = process.env.STORYBLOK_SPACE_ID;

if (!STORYBLOK_TOKEN) {
  console.error("❌ NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN not found");
  console.error("   Please check your .env.local file");
  process.exit(1);
}

const testEndpoints = [
  "/cdn/stories/home",
  "/cdn/stories/home-vi",
  "/cdn/spaces/me",
];

async function testStoryblokConnection() {
  console.log("🧪 Testing Storyblok Connection...\n");

  let successCount = 0;
  let failureCount = 0;

  for (const endpoint of testEndpoints) {
    try {
      const url = `https://api.storyblok.com/v2${endpoint}?token=${STORYBLOK_TOKEN}`;

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        console.log(`✅ ${endpoint}: OK`);
        if (endpoint.includes("/stories/")) {
          console.log(`   - Story ID: ${data.story?.id || "N/A"}`);
          console.log(
            `   - Components: ${Object.keys(data.story?.content || {}).length}`,
          );
        }
        successCount++;
      } else {
        console.log(`❌ ${endpoint}: ${data.error || response.status}`);
        failureCount++;
      }
    } catch (error) {
      console.log(`❌ ${endpoint}: ${error.message}`);
      failureCount++;
    }
  }

  console.log("\n" + "=".repeat(50));
  console.log(`✅ Passed: ${successCount}/${testEndpoints.length}`);
  console.log(`❌ Failed: ${failureCount}/${testEndpoints.length}`);
  console.log("=".repeat(50));

  if (failureCount === 0) {
    console.log("\n🎉 All tests passed! Storyblok connection is working.");
    process.exit(0);
  } else {
    console.log("\n⚠️ Some tests failed. Check your configuration.");
    process.exit(1);
  }
}

testStoryblokConnection();
