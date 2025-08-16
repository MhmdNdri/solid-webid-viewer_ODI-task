# Testing Guide for Solid WebID Profile Viewer

## 🎯 Assessment Requirements Testing

### 1. **Core Functionality Tests**

#### ✅ WebID Query Parameter Support

Test these URLs in your browser:

```bash
# Primary test WebID (Tim Berners-Lee - SolidCommunity)
http://localhost:5174/?webid=https://timbl.solidcommunity.net/profile/card#me

# Alternative test WebID (Tim Berners-Lee - Inrupt)
http://localhost:5174/?webid=https://id.inrupt.com/timbl

# Solid Community Contributors (from WebID Profile spec)
http://localhost:5174/?webid=https://csarven.ca/#i
http://localhost:5174/?webid=https://rhiaro.co.uk/#i
http://localhost:5174/?webid=https://ruben.verborgh.org/profile/#me
http://localhost:5174/?webid=https://melvincarvalho.com/#me
http://localhost:5174/?webid=https://deiu.me/profile#me

# Test URL encoding
http://localhost:5174/?webid=https%3A//timbl.solidcommunity.net/profile/card%23me
```

#### ✅ Default Behavior Test

```bash
# Access without webid parameter - should redirect to default
http://localhost:5174/

# Should automatically show Tim Berners-Lee's profile
```

### 2. **Profile Display Requirements**

#### ✅ Minimum Required Data Display

- [ ] **Profile Image** - User's photo/avatar
- [ ] **Contacts** - At least one contact method
- [ ] **Name** - User's display name
- [ ] **WebID URL** - The identifier being viewed

#### ✅ Additional Profile Information

- [ ] **Description/Bio** - If available
- [ ] **Organization** - Work affiliation
- [ ] **Multiple Contact Types**:
  - Email addresses
  - Phone numbers
  - Websites/Homepage
  - Social media accounts

### 3. **Content Type Support Tests**

#### ✅ RDF Format Compatibility

Test WebIDs that return different content types:

```bash
# Turtle format (primary)
curl -H "Accept: text/turtle" https://timbl.solidcommunity.net/profile/card#me

# JSON-LD format
curl -H "Accept: application/ld+json" https://id.inrupt.com/timbl

# HTML with RDF (fallback)
curl -H "Accept: text/html" https://timbl.solidcommunity.net/profile/card#me
```

### 4. **Error Handling Tests**

#### ✅ Invalid WebID URLs

```bash
# Non-existent domain
http://localhost:5174/?webid=https://invalid-domain-12345.com/profile

# Valid domain, invalid path
http://localhost:5174/?webid=https://example.com/nonexistent-profile

# Malformed URL
http://localhost:5174/?webid=not-a-valid-url

# Empty WebID parameter
http://localhost:5174/?webid=
```

#### ✅ Network Error Simulation

- Disconnect internet and test offline behavior
- Test with slow network connections

### 5. **UI/UX Testing**

#### ✅ Responsive Design

Test on different screen sizes:

- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

#### ✅ Glassmorphism Design Elements

- [ ] **Glass effect** - Backdrop blur and transparency
- [ ] **Black and white theme** - Monochromatic color scheme
- [ ] **Smooth animations** - Loading and transition effects
- [ ] **Hover interactions** - Button and card hover states

#### ✅ Interactive Elements

- [ ] **WebID Input Field** - Can enter new WebIDs
- [ ] **Example WebIDs** - Clickable examples work
- [ ] **Contact Actions** - Copy and external link buttons
- [ ] **Error Recovery** - Retry and change WebID buttons

### 6. **Performance Testing**

#### ✅ Loading Performance

- [ ] **Fast Initial Load** - Under 3 seconds
- [ ] **WebID Parsing** - Quick RDF processing
- [ ] **Caching** - Subsequent loads are faster
- [ ] **Error Recovery** - Quick retry mechanisms

### 7. **RESTful Principles Testing**

#### ✅ HTTP Compliance

- [ ] **Proper Accept Headers** - Requests correct content types
- [ ] **Status Code Handling** - 200, 404, 500 responses
- [ ] **Content Negotiation** - Falls back gracefully
- [ ] **Caching Headers** - Respects cache directives

## 🚀 **Quick Test Script**

Run this test sequence:

1. **Start the server:**

   ```bash
   pnpm dev
   ```

2. **Basic functionality:**

   - Open http://localhost:5174/
   - Verify Tim Berners-Lee's profile loads
   - Check profile image displays
   - Verify contact information shows

3. **WebID parameter testing:**

   - Test: `?webid=https://id.inrupt.com/timbl`
   - Verify different profile loads
   - Test URL with special characters

4. **Error handling:**

   - Test invalid WebID: `?webid=https://invalid.com/profile`
   - Verify error message displays
   - Test retry functionality

5. **UI/UX testing:**
   - Try different screen sizes
   - Test WebID input field
   - Click example WebIDs
   - Test contact copy/link buttons

## 📋 **Assessment Checklist**

- [ ] WebID query parameter works correctly
- [ ] Default WebID behavior (Tim Berners-Lee)
- [ ] Profile image displays
- [ ] Contact information shows
- [ ] Glassmorphism design implemented
- [ ] Black and white theme
- [ ] Responsive design works
- [ ] Error handling for invalid WebIDs
- [ ] Loading states show properly
- [ ] RESTful API calls with proper headers
- [ ] Multiple content type support

## 🎯 **Deployment Testing**

Before submission, test the deployed version:

- [ ] All functionality works in production
- [ ] CORS issues resolved
- [ ] HTTPS WebIDs work correctly
- [ ] Performance is acceptable
- [ ] All example WebIDs load properly

## 📝 **Documentation for Submission**

Prepare these for your submission:

1. **GitHub Repository** - Clean, well-documented code
2. **Live Demo URL** - Working deployment
3. **README** - Clear setup and usage instructions
4. **Screenshots** - Show the glassmorphism design
5. **Test Results** - Document what you've tested
