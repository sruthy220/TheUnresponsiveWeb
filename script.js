var tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".two",
        start: "0% 95%",
        end: "50% 50%",
        scrub: true,
        // markers: true
    }
});
var tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".two",
    start: "0% 95%",
    end: "50% 50%",
    scrub: true,
    // markers: true
  }
});

// Animate all three at the same time
tl.to("#Fanta", {
    top: "120%",
    left: "-2%"
}, 0)  // <-- the "0" here means start at the beginning of the timeline
  .to("#slice2", {
    top: "100%",
    left: "5%"
}, 0)  // start at the same time as #Fanta
  .to("#oranges", {
    top: "160%",
    left: "20%"
}, 0); // start at the same time as #Fanta and #slice2

gsap.to("#leaf3", {
    scrollTrigger: {
        trigger: ".two",
        start: "top 95%",   // starts early because it's far from next page
        end: "top 50%",     // ends at the target scroll point
        scrub: true,
        // markers: true
    },
    top: "110%",          // final position
    rotate: 290,
    left: "90%",
});

gsap.to("#leaf3_1", {
    scrollTrigger: {
        trigger: ".two",
        start: "top 90%",   // starts later because it's closer
        end: "top 50%",     // same end point as top leaf
        scrub: true,
        // markers: true
    },
    top: "110%",
    rotate: 620,
    right: "5%",
});
var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".three",
        start: "0% 95%",
        end: "50% 50%",
        scrub: true,
        // markers: true
    }
});
tl2.to("#Fanta", {
    top: "227%",
    left: "39%",
    width: "24vw",
})

