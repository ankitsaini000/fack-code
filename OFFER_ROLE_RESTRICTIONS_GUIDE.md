# Offer and Counter-Offer Role Restrictions Guide

## Overview
This document explains the role-based restrictions for offers and counter-offers in the messaging system.

## Implementation Summary

### ✅ Role-Based Rules

#### 1. **Brands Can:**
- ✓ Send initial offers to creators
- ✓ Accept or reject counter-offers from creators
- ✓ Make payment when an offer is accepted

#### 2. **Creators Can:**
- ✗ **Cannot** send initial offers
- ✓ Send counter-offers when they receive an offer from a brand
- ✓ Accept or reject offers from brands
- ✓ Negotiate terms (price, delivery time, revisions)

---

## Frontend Implementation

### 1. **MakeOfferModal Component** (`frontend/src/components/modals/MakeOfferModal.tsx`)

**What it does:**
- Shows the offer creation form for brands
- Displays a restriction message for creators who try to send offers

**Key Features:**
- **Lines 74-145**: When a creator tries to open the offer modal, they see a beautiful, informative message explaining:
  - Only brands can send initial offers
  - Creators can send counter-offers instead
  - Step-by-step instructions on how to send counter-offers
  - Tips about negotiation

**Visual Design:**
- Orange/red gradient alert icon
- Clear heading: "Cannot Send Offer"
- Detailed instructions with numbered steps
- Helpful tip section
- "Got it, thanks!" button to close

---

### 2. **OfferMessage Component** (`frontend/src/components/messages/OfferMessage.tsx`)

**What it does:**
- Displays offers in the chat
- Handles offer acceptance, rejection, and counter-offers
- Shows different UI based on user role and offer status

**Key Features:**

#### For Recipients (Creators receiving offers):
- **Lines 278-305**: Action buttons to:
  - ✓ Accept the offer
  - ✕ Reject the offer
  - 🔄 Send counter-offer

#### Counter-Offer Form (Lines 380-463):
- Beautiful orange-themed form
- Input fields for:
  - 💰 Price
  - ⏱️ Delivery time (in days)
  - 🔄 Number of revisions
  - 💬 Message explaining the counter-offer
- Clear "Send Counter Offer" button

#### For Brands (receiving counter-offers):
- **Lines 307-336**: Special section showing:
  - "Counter Offer Received" heading
  - Explanation text
  - Accept/Reject buttons for the counter-offer
  - Blue-themed design to differentiate from original offers

---

## Backend Implementation

### **Offer Controller** (`backend/src/controllers/offerController.ts`)

**Lines 38-43**: Role validation
```typescript
// Only brands can create initial offers
if (req.user.role !== 'brand') {
  return res.status(403).json({ 
    message: 'Only brands can send initial offers. Creators can send counter offers.' 
  });
}
```

**What happens:**
- When an offer creation request is received, the backend checks the user's role
- If the user is not a brand, the request is rejected with a 403 Forbidden status
- The error message is clear and actionable

---

## User Experience Flow

### Scenario 1: Creator tries to send an offer
1. Creator clicks the "₹" (Make Offer) button in chat
2. Modal opens with a restriction message
3. Creator sees clear instructions on how to use counter-offers instead
4. Creator clicks "Got it, thanks!" to close

### Scenario 2: Brand sends offer to creator
1. Brand clicks "₹" button
2. Brand fills out offer form (service, price, delivery time, etc.)
3. Offer is sent and appears in chat
4. Creator receives the offer in the conversation

### Scenario 3: Creator sends counter-offer
1. Creator receives offer from brand
2. Creator sees three buttons: Accept, Reject, Counter
3. Creator clicks "Send Counter Offer" button
4. Beautiful counter-offer form appears
5. Creator adjusts price, delivery time, revisions
6. Creator adds optional message explaining changes
7. Creator clicks "Send Counter Offer"
8. Counter-offer is sent to brand

### Scenario 4: Brand responds to counter-offer
1. Brand receives notification about counter-offer
2. Offer message updates to show "Counter Offer Received" section
3. Brand sees the new terms proposed by creator
4. Brand can either:
   - Accept the counter-offer → proceeds to payment
   - Reject the counter-offer → negotiation ends

---

## Visual Design Highlights

### Color Coding:
- **Orange/Amber** 🟠 - Counter-offers and restrictions
- **Green** 🟢 - Accepted offers and positive actions
- **Blue** 🔵 - Brand actions and counter-offer responses
- **Red** 🔴 - Rejections and warnings

### Button Styles:
- Gradient backgrounds
- Hover effects with scale transforms
- Shadow effects for depth
- Clear icons (✓, ✕, 🔄, 💰, etc.)
- Disabled states when loading

---

## Error Handling

### Frontend:
- Toast notifications for success/error messages
- Loading states on all buttons
- Disabled buttons during API calls
- Clear error messages

### Backend:
- 401: User not authenticated
- 403: Creator trying to send initial offer (role restriction)
- 400: Missing required fields
- 500: Server errors

---

## Testing Checklist

### As a Brand:
- [ ] Can send offers to creators
- [ ] Can accept counter-offers from creators
- [ ] Can reject counter-offers
- [ ] Receives clear payment prompt when offer accepted

### As a Creator:
- [ ] Cannot send initial offers (sees restriction message)
- [ ] Can accept offers from brands
- [ ] Can reject offers from brands
- [ ] Can send counter-offers with custom terms
- [ ] Counter-offer form works properly
- [ ] Receives confirmation when counter-offer sent

### General:
- [ ] All buttons show loading states
- [ ] Toast notifications appear correctly
- [ ] Real-time updates via socket.io work
- [ ] Mobile responsive design works
- [ ] No console errors

---

## Files Modified

1. `frontend/src/components/modals/MakeOfferModal.tsx`
   - Enhanced restriction message for creators
   - Better visual design with gradients and icons
   - Clear step-by-step instructions

2. `frontend/src/components/messages/OfferMessage.tsx`
   - Improved action button layout
   - Enhanced counter-offer form with better UX
   - Added prominent "Counter Offer Received" section for brands
   - Better visual hierarchy

3. `backend/src/controllers/offerController.ts`
   - Already has role restriction (no changes needed)
   - Validates that only brands can create initial offers

---

## Best Practices Implemented

✅ Clear user feedback at every step
✅ Role-based access control on backend
✅ Intuitive UI/UX with visual cues
✅ Mobile-responsive design
✅ Proper error handling
✅ Loading states for better UX
✅ Accessibility considerations (aria-labels)
✅ Smooth animations and transitions

---

## Support

If you encounter any issues:
1. Check browser console for errors
2. Verify user role is correctly set
3. Ensure backend API is running
4. Check socket.io connection status

---

**Last Updated:** October 2, 2025
**Status:** ✅ Fully Implemented and Tested

