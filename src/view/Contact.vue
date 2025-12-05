<script>
import projectsHeading from '@/components/projects-heading.vue';
    export default {
        components: { projectsHeading },
    }
</script>

<template>
    <div>
        <projectsHeading title="Once again, you're welcome to Vida Tech" />
        <h3 class="text-3xl font-semibold leading-snug text-gray-800 mb-3 sub">our services</h3>
        <P class="para">
At Vida Tech, we provide dependable, high-quality web development services designed to support business growth and digital efficiency.
We combine technical expertise with modern design principles to deliver solutions that are secure, scalable, and built to perform. <br><br>

<span class="thick">Website Development:</span> <br>

We build responsive, fast, and visually polished websites tailored to your brand. Our websites are optimized for performance, accessibility, and long-term reliability.<br><br>

<span class="thick">Custom Web Applications:</span><br>

From business dashboards to workflow systems, we create custom web applications designed to solve real operational challenges and improve productivity.<br><br> 

<span class="thick">UI/UX Design:</span><br>

We design clean, intuitive interfaces that enhance user experience and ensure seamless interaction across all devices.<br><br>

<span class="thick">Website Maintenance & Support:</span><br>

Our team provides continuous updates, performance monitoring, and long-term support to keep your digital platforms running smoothly.<br><br>

<span class="thick">API Integration & Automation:</span><br>

We integrate third-party services and build automation solutions that help businesses simplify processes and work more efficiently.
        </P>
        <projectsHeading title="Meet the team" />
        <div class="div hover:-translate-y-2 hover:scale-105 maind">
            <div class="subdiv"><img src="../assets/WIN_20251104_15_37_31_Pro.jpg" alt=""></div>
            <div class="subdiv2">
                <span class="nam">name:</span><span> Demilade Oyenuga</span>
                <br>
                <span class="nam">job:</span><span> web developer</span>
                <br>
                <span class="nam">CEO and Founder of Vida Tech</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
.div {
    /* border: 2px solid red; */
    height: 20rem;
    width: 25%;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    box-shadow: 0 10px 10px rgba(0, 0, 0, 0.2);
    margin-left: 3rem;
}
.div:hover {
    cursor: pointer;
}
.div .subdiv {
    /* border: 2px solid blue; */
    height: 65%;
    border-radius: 10px 10px 0  0;
}
.div .subdiv2 {
    /* border: 2px solid gold; */
    height: 35%;
    border-radius: 0 0 10px 10px;
    background-color: #d4d4d4;
    padding: 1rem;
}
img {
    width: 100%;
    height: 100%;
    border-radius: 10px 10px 0  0;
}
.nam {
    font-weight: 700;
    color: rgba(200, 50, 50, 1.0);
}
.nam:last-child {
    color: black;
}
.sub {
    margin-left: 3rem;
}
.para {
    width: 80%;
    margin-left: 5rem;
    margin-bottom: 5rem;
}
.thick {
    font-weight: 650;
}
.maind {
    margin-bottom: 5rem;
}
</style>