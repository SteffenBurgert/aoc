const serviceName = process.env.SERVICE_NAME || 'service';

module.exports = {
  branches: [
    "main",
    {
      name: process.env.GITHUB_REF_NAME,
      prerelease: `SNAPSHOT-${process.env.GITHUB_REF_NAME?.replace(/[^a-zA-Z0-9]/g, '')}`
    }
  ],
  tagFormat: `${serviceName}-v\${version}`,
  plugins: [
    ["@semantic-release/commit-analyzer", {
      "preset": "angular",
      "releaseRules": [
        { "message": "**", "release": "patch" }
      ]
    }],
    "@semantic-release/release-notes-generator",
    ["@semantic-release/exec", {
      "prepareCmd": "echo \"NEW_VERSION=\${nextRelease.version}\" >> $GITHUB_ENV"
    }],
    "@semantic-release/github"
  ]
};