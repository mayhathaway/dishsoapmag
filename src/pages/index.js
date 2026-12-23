import React from "react"
import { Link, graphql, useStaticQuery } from "gatsby"
import cx from "classnames"

import Footer from "../components/footer"
import Head from "../components/head"
import Nav from "../components/nav"
import MobileNav from "../components/mobileNav"
import indexStyles from "./index.module.scss"
import soaphead from "../images/soaphead.png"
import layoutStyles from "../components/layout.module.scss"
import aboutStyles from "./about.module.scss"
import mar10 from "../images/mar10.jpeg"
import spt15 from "../images/spt15.jpeg"

const IndexPage = () => {
  const data = useStaticQuery(graphql`
    query {
      allContentfulBlogPost(
        sort: { fields: publishedDate, order: DESC }
        limit: 4
      ) {
        edges {
          node {
            title
            slug
            thumbnail {
              title
              resize(width: 290, height: 165) {
                src
              }
            }
          }
        }
      }
    }
  `)

  // if just putting &nbsp; doesn't work, use <span>&nbsp;</span>
  // &nbsp; => space, &ensp; => two spaces, &emsp; => four spaces (tab)///
  return (
    <div>
      <Head title="home"/>
      <MobileNav />
      <Nav />
      <div className={indexStyles.green}>
        <div className={cx(indexStyles.row, indexStyles.soapRow)}>
        <div className={cx(layoutStyles.content,indexStyles.new)}>
          <div className={indexStyles.missiontwo}>
            <h3 className={indexStyles.postauthor}>Ed Moorman</h3>
            <h1 className={indexStyles.posttitle}>Does Anyone Want This Humanoid Ceramic Fish That Devours Everyone I Love?</h1>
          <p className={indexStyles.posttext}>        
When I was in my twenties, I broke a porcelain sculpture of his egg-spawn that I found in a flea market sandwiched between my apartment and a bakery that always got my order wrong. Every other Saturday morning I wandered the flea market’s aisles, breathing mothball air and looking for vintage milk glass or a green velvet chaise lounge or something equally damning to center my apartment around while my husband, nearing his editor’s deadline and manic, deleted and re-typed the same comma for two and a half hours next door.
<br></br>
<br></br>Pure white with a delicate coral base, each individual egg a tiny gelatinous pearl, how could I not be drawn towards it? The sculpture was soft and cool to the touch, a motherly instinct that my sister-in-law once said I lacked swelling in my gut as I cradled the ethereal thing in my palms. But only for a moment. My fingers, slick with croissant grease, lost traction on the egg-spawn’s smooth surface. It slipped out of my hands and shattered on the tile.
<br></br>
<br></br>Had I been served my typical plain bagel with a blueberry smear, notoriously grease-free, none of this would’ve happened. I’m hesitant to blame the croissant itself, though, as it was a particularly good croissant, an unreplicable culinary experience that provided unexpected relief to a bout of particularly intense morning sickness. Given the chance to go back in time, I’m not sure I’d be able to resist the gravitational pull of my tongue towards that flaky mass. Nor the pull of my greased fingertips towards the intricate details of the egg-spawn.
<br></br>
<br></br>I tried, feebly, to piece together the shards, the croissant grease causing me to drop them over and over again, shards turning into more shards, until I was stopped by the shopkeeper, who, given the circumstances, was forgiving of the entire situation. The ceramic fish-father of the cursed demon eggs, glowering at me from the top shelf, not so much.
<br></br>
<br></br>The next day, I got a call from my mother. Her voice was barely audible through her tears, telling me about a fish-creature that broke into my childhood home in the middle of the night and swallowed my father whole—quite a feat for an unbending figurine barely a foot tall. She was next, of course, and then my sisters, my tennis coach, the cashier at Kroger with the snaggle-tooth, and, finally, my husband, who was becoming increasingly annoyed at his place in line of my doomed loved ones but wouldn’t admit to it, which gave me the ick and was only resolved after five and a half weeks of marriage counseling.
<br></br>
<br></br>When there was no one left to devour, the fish-father appeared on my doorstep. I assume he was waiting for me to develop feelings for someone new or, possibly, for myself, though we both seemed to understand the limitations of his abilities. I was going to leave him outside, like one of those porch geese, but then I noticed the iridescent shimmer in his gills and how it brought out the purple in my drapes, so I placed him on the coffee table instead.
<br></br>
<br></br>So why do I want to get rid of him, if not to pass on some sort of terrible curse?
<br></br>
<br></br>Well—he clashes with my new couch.
<br></br>
<br></br>I should’ve brought a sample square home from the furniture store before committing to such a large purchase, yes, I’ll own up to that much, but it was on sale and this woman with a hawk’s beak for a nose kept circling around me, waiting for me to take my fingers off the tag. I had to act fast—you understand how these things go.
<br></br>
<br></br>I’m not entirely sure if he’ll stay with you after you take him, since I’m mostly certain that he’s omnipresent and entirely certain that he’s indestructible (unlike his unborn children, though I suppose even gods are vulnerable in the early stages). He might stay if you make him a shrine or some sort of pedestal. He’s fond of the ornately designed faux-gold encasement that I bought to hide the branding of my tissue box and always seems to glow in the light of my Vanilla Cupcake Yankee candles. On Tuesdays he watches Golden Girls as a pint of Ben & Jerry’s sweats into a puddle in front of his still form. Phish Food is his favorite flavor, unsurprisingly, and I’ve found it best not to disturb his rituals. 
<br></br>
<br></br>He won’t devour everyone that you love, if that’s what you’re worried about. His behavior seems to be controlled by, not motivated by, revenge. Otherwise, why didn’t he stop me that day in the flea market? Devour me before I destroyed his lineage? Is it possible that he was looking for a way out, unable to find the words to express how estranged he felt from his life? Was he scared of motherhood? Of ruining the lives of those little egg-things through sheer incompetence? Or was he more afraid of being good at it, his PhD collecting dust while he stayed home, waiting to become pregnant for the fourth, fifth time? Did the fish-father imagine endless nights spent soothing wiggling creatures that refused to sleep while his husband typed away at his third bestseller in the attic? When I walked up to his effeminate human-esque legs at the flea market and shattered what he knew to be his life, how long did he mourn before rising from the shards a new, independent being completely untethered from all previous responsibilities—his only worry, now, how he’s going to satiate the ever-hungry urge to take growing inside his porcelain gut?
<br></br>
<br></br>Again, I’m certain that no harm will come to you or your loved ones if you take this otherworldly ceramic fish-thing off my hands, so please don’t waste your time on trivial thoughts such as those. He’s just too pretty a thing to go unnoticed.


            </p>
          </div>
          </div>
          <div className={layoutStyles.content}>
          <div className={indexStyles.missiontwo}>
            <p>
When not writing, Eddie Elizabeth can be found sculpting faces into cups and other clay things. They received an honorable mention in the 24th and 25th annual Wergle Flomp Humor Poetry Contest and were shortlisted for SmokeLong Quarterly’s Grand Micro Contest in 2025. In 2026, they received an MFA from Georgia College & State University. Their work appears in takahē magazine, Winning Writers, and elsewhere.
</p>
              </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default IndexPage