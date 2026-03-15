# Greenfield Next.js Travel Journal

## App Overview
- Build a full-stack travel journal app from scratch using Next.js and AWS Amplify Gen 2
- No existing frontend or backend code — start from nothing
- Users can create trips and write journal entries

## Key Features
- User authentication (sign up, sign in, sign out)
- Create and list trips with title and description
- Each trip has journal entries with title and content
- Owner-based authorization (users can only see their own trips)

## Data Requirements
- Trip model: title (required), description (optional), owner
- Entry model: title (required), content (required), belongs to Trip
- Owner-based auth on all models

## Technical Requirements
- Frontend: Next.js with App Router
- Backend: AWS Amplify Gen 2 with TypeScript
- Auth: Cognito with email login
- Data: GraphQL API with DynamoDB
- Deploy backend using deploy_amplify tool
- Project must pass `npm run build`
