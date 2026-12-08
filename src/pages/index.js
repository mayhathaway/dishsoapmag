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
            <h3 className={indexStyles.postauthor}>Travis Shosa</h3>
            <h1 className={indexStyles.posttitle}>Stoop to Me</h1>
          <p className={indexStyles.posttext}>        
We were at this basement bar in Montreal with some French name I can’t pronounce or even remember. The room was small in a cozy way, as opposed to that anxiety-producing way, with the uneven cobblestone walls reminding us we were somewhere nice but alive. We’d had some THC sodas at the apartment before coming–I remember I had four, you had three–and we rambled about how backwards the selling monopoly and consumption laws were. We resolved to stick to pear ciders and salt & vinegar kettle chips during the show, to mete out a mellow crossfade that made us light enough to drift over to the others in the basement bar and strike up conversations we’d otherwise be too nervous to start. But I swear on my life, other than the band, you were the only one there, the rest a muddle of people-shaped outlines.
<br></br>
<br></br>This band–The Tubs–were playing, and we were there more for me than you. Which isn’t to say you were there begrudgingly, but that you likely wouldn’t have been there if I hadn’t asked. You were more into metal and I said <i>maybe they’ll play their “Fade to Black” cover</i> and you called me a <i>fucking poser</i> in a way that seemed half-kidding, half-serious. I lingered on that. The band took the stage and the people-shaped outlines crowded toward the floor speakers, knocking into one another, their mugs sloshing gently like the tide.
<br></br>
<br></br>The band opened with “Narcissist” and you gave me a condemning look that seemed half-kidding, half-serious. I lingered on that. I think it showed in my face because you sputtered and started cracking up and you said <i>okay, these guys aren’t too bad</i>. You asked <i>how long have they been around?</i> And I said <i>seven years, but have you heard of Joanna Gruesome? Kinda a Joy Division / New Order deal. Or a Women / Viet Cong deal. But not as morbid</i>. And you said <i>Preoccupations</i> and I said <i>oh, yeah, that’s right</i> because it was true, you can always change. And you said <i>but yeah, I’ve heard Joanna Gruesome before. They sound different now, kinda like Bob Mould. What changed?</i> I said <i>different drummer</i> and you asked <i>that’s it</i>? And I said <i>sort of, they brought in a fiddle player for some of the new songs</i>. But the fiddle player wasn’t there because he wasn’t officially in the band, so we stood there listening to a fiddleless rendition of “Stoop to Me,” knowing what was missing but trying to appreciate what we had.
<br></br>
<br></br>When the band closed on “Who’s Gonna Love You Now?,” you tried to spin kick one of the outlines because you’d had a few too many pear ciders and hadn’t been to a mosh-free show in a while. I stopped you and told you about the time I brought a friend to see Dinosaur Jr. and how a guy who snuck in a bag of pot that must’ve been laced with angel dust started crowdkilling all of the Gen Xers. You laughed and I teased that <i>you don’t wanna be that guy</i> and you slapped me in a way that seemed half-kidding and half-serious and I lingered on that.
<br></br>
<br></br>The show ended and I bought us t-shirts and a copy of the new record and I called us a cab home. You wanted to hear the version of “Stoop to Me” with the fiddle, so I put the record on the turntable. And Chris Haigh’s fiddle hook kicked in and your eyes lit up like the craziest, craziest stars and you said <i>man, I would’ve loved to hear this live</i>. And I could feel my ribs trying to break through my skin, it was so painful I couldn’t give you that moment, and then they did. My ribs tore through my pink flesh and recalcified into twenty-three new arms. You tilted your head and said <i>I think there’s one missing</i> and I said <i>yeah, probably</i>.	
<br></br>
<br></br>I collected all the instruments required for the full arrangement of “Stoop to Me”: the guitars, the bass, drums, keys, and the fiddle. And I played, shuffling and flailing my rib-arms every which way just to make you smile. And you did. And you sang with me. And none of this ever happened. Not the rib-arms or the pear ciders or Montreal or any of it. I don’t even have a passport. How could I be in Montreal and most of all, why would you ever sing with me?

            </p>
          </div>
          </div>
          <div className={layoutStyles.content}>
          <div className={indexStyles.missiontwo}>
            <p>
Travis Shosa is a writer from Spring, TX. Their creative writing is featured in Stanchion, Maudlin House, HAD, Bending Genres, fifth wheel press, HAWKEYE, and lots of other cool places. They have been nominated for the Pushcart Prize, Best of the Net, and Best Small Fictions. Their journalism has been featured in Pitchfork, Bandcamp Daily, The Line of Best Fit, PAPER, and others.   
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