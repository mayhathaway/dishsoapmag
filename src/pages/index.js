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
            <h3 className={indexStyles.postauthor}>Agnes Mathie</h3>
            <h1 className={indexStyles.posttitle}>Given How Embarrassing it Would Be to Care</h1>
          <p className={indexStyles.posttext}>        
Harper is the right kind of blonde (straightened) and the right kind of tan (white). She’s not getting <i>all</i> A’s in her classes, which is fine, given how embarrassing it would be to care so much about Introduction to Anthropology that you get an A in it. It’s not like she’s struggling to pass, though: she’s not one of those students who’s going to need some extra nice Professor to shepherd them to the Counseling Center, and she’s not about to get suspended for lack of academic progress. Harper would <i>never</i> get suspended.
<br></br>
<br></br>Harper knows how to dress, and she notices when some other girl, who’s crouched over a few rows in front of her and raising her hand <i>way</i> too much in Intro to Anthro, is wearing a sweater that looks like a Grandma’s sweater–but not, like, in a cool way. In a sad way. In a prematurely old way. 
<br></br>
<br></br>The uncoolness of the sweater is, in fact, mostly made up by the way the sweater combines with other features of this girl’s person (for example, the fact that if her body ever showed up on Harper’s feed, it would probably be with script over top that said: <i>Body Positivity</i> or <i>Sizes for Every Body!</i>), but Harper doesn’t really decipher this consciously: the intuition of the sweater’s uncoolness just comes to her directly, as objective. She sees the sweater with her eyes. She sees the uncoolness with her eyes. 
<br></br>
<br></br>Harper doesn’t say anything about the sweater to the girl (whoever she is), because Harper isn’t some kind of children’s-media villain. She does say something about it to Kayla, who’s sitting next to her, and they giggle about it, but the crouched-over girl (whoever she is) doesn’t even hear. There are a few other people who are <i>not</i> the crouched-over girl who <i>do</i> hear, and if you asked Harper, “What if those <i>other</i> kids overheard you?” Harper would probably reply that if they heard it, they knew she was right, and if they had a sweater like that, they should give it back to their Grandma or at least not wear it in public where someone like Harper, who actually knows something about how to competently be in society, can see them doing it. 
<br></br>
<br></br>Harper pretty much always talks like she’s making a point that everybody ought to know already, like she’s just stating facts. She talks this way, at least, to most people. But not to her Dad. When her Dad calls, she sits on her dorm room bed and her voice goes up a whole octave and she says “Hi, Daddy,” and, “Thanks, Daddy,” and, “I love you, Daddy.” Harper’s not embarrassed about this because she’s her Daddy’s Little Girl, and that’s exactly who she’s supposed to be. Maybe other girls talk to their Dad like their Dad’s their work colleague, but that’s weird and sad: <i>that</i> would be embarrassing. Harper is doing it <i>correctly</i>. 
<br></br>
<br></br>There’s also a correct way to get food at the cafeteria in the dorm, and Harper knows that intuitively, as well. For example, the boy over there, who’s picking the gross-looking sausage patty? He’s publicly revealing that he thinks that sausage patty is <i>desirable</i>: think about <i>that</i>. Harper picks stuff that’s <i>actually</i> desirable. 
<br></br>
<br></br>Harper isn’t special or uniquely cool or something: she’s just <i>normal</i> and, like, pays attention to how things work.
<br></br>
<br></br>Now, today in the cafeteria, there are waffle corners that you can get at the buffet. They’re ready-made: it’s not like you have to carry batter over to the waffle makers and put it in there and hover for four whole minutes waiting for it to be done–which would be different. You can just grab these, and remain neutral on whether you think they’re <i>so</i> desirable that it would be worth waiting for them in front of everybody. 
<br></br>
<br></br>So, Harper grabs three waffle corners–she doesn’t need a <i>whole</i> waffle–and she grabs two little plastic containers of syrup, and she goes to sit with her friends. 
<br></br>
<br></br>If you look at a waffle a certain way, it appears to be a series of cups. 
<br></br>
<br></br>I guess it’s mostly toddlers who naturally happen upon this way of seeing. The “cups,” for one thing, are very <i>small</i>cups. And the opportunity this cup-vision of the waffle presents is also pretty childish: to drink so many discrete servings of syrup, like it’s orange juice, as one eats one’s breakfast. 
<br></br>
<br></br>And yet Harper is revealing herself (college freshman), to be someone who sees waffles this way. 
<br></br>
<br></br>She’s carefully filling each waffle-cup with syrup, pouring from the first of her two little plastic tubs. She only does a couple cups at a time. This is out of consideration for the waffle. Waffles can’t handle being cups for very long. The syrup tends to disappear into them, and then they slouch off into lumps of sweetened, cooked batter. So if you really want do the cup thing properly, you’ve got to go slowly, deliberately: fill a few, eat a few, fill a few, eat a few. And Harper is doing that: patiently, just these few, and then another few, little servings of syrup. 
<br></br>
<br></br>Well, relative to the amount of waffle, each cup is actually a rather <i>large</i> serving of syrup. 
<br></br>
<br></br>There’s some kid stuff you’re allowed to do, when you’re in college. Like how all the Cute Girls bring their favorite stuffed animal with them when they move into the dorm, and they pretend to be self-conscious about it, but really it’s a public signal that they’re not threatening or like, too masculine, and that they had a Normal childhood. 
<br></br>
<br></br>Maybe this waffle-cup thing is one of those things.
<br></br>
<br></br>I don’t know, though…
<br></br>
<br></br>Harper is concentrating, serious about her task. She hasn’t fallen <i>completely</i> out of her friends’ conversation, but if you had some kind of chart about how active she was, and you were comparing this breakfast with walking to class or socializing at the house party later, there would be a definite difference. Laura is talking about how off-putting it is that her TA has sweat stains under his arms, and Harper is just, kind of, not saying <i>anything</i>. Not even nodding: yes, of course, Very Bad.
<br></br>
<br></br>She’s wrapped up in her waffle-cup project. Focused.
<br></br>
<br></br>In this silence, there seems to be a sort of potential. 
<br></br>
<br></br>Maybe in the way it speaks to a kind of dedication, a dedication which is also rather reminiscent of a child. 
<br></br>
<br></br>Think of a child, carefully stacking blocks. 
<br></br>
<br></br>Think of a child, putting on a play crown and a play boa and declaring herself queen of everybody. 
<br></br>
<br></br>Somebody’s got to be seeing this. 
<br></br>
<br></br>Not Kayla and Laura, probably (in an important way, they can never see Harper doing anything). 
<br></br>
<br></br>But probably one of these other kids in this dormitory cafeteria. Like the boy who grabbed the sausage patty, who Harper thinks is gross for not noticing when things are gross. He’s probably sitting by himself. 
<br></br>
<br></br>Maybe he feels kind of alone sometimes, like he’s awake already, and everybody else is still coming out of a dream about High School. 
<br></br>
<br></br>Maybe he sees Harper and her waffle cups, and he smiles to himself.


            </p>
          </div>
          </div>
          <div className={layoutStyles.content}>
          <div className={indexStyles.missiontwo}>
            <p>
Agnes Mathie teaches philosophy and lives in New York with her husband and two small kids.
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