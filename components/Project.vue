<template>
  <div class="project">
    <div class="project__blockFixed">
      <button class="project__buttonDropdown" @click="toogleDropdown">
        <div class="project__blockName">
          <img
            src="/picture/svg/IconDropdown.svg"
            alt=""
            width="20"
            height="20"
            class="project__icon"
            :class="{ 'project__icon--open': projectData.isOpen }"
          /><span>{{ projectData.selectProject.name }}</span>
        </div>
        <span class="project__tag project__tag--gutter">
          {{ projectData.selectProject.tag }}</span
        >
      </button>
      <Transition name="slide-fade">
        <ul v-show="projectData.isOpen" class="project__dropdownMenu">
          <li
            v-for="option in projectData.options"
            :key="option.name"
            @click="selectProject(option)"
          >
            <div
              v-if="option.name !== projectData.selectProject.name"
              class="project__dropdownItem"
            >
              <span>{{ option.name }}</span>
              <span class="project__tag"> {{ option.tag }}</span>
            </div>
          </li>
        </ul>
      </Transition>
      <Banner
        text="Hills is a travel agency specializing in mountain getaways. Whether you are an avid hiker, an extreme sports enthusiast or simply looking for a peaceful stay in the heart of nature, Hills offers you unique and memorable experiences in the most beautiful mountain regions of the world."
      />
    </div>
    <ul class="project__pictureFlexWeb">
      <li
        v-for="(item, index) in projectData.selectProject.picture"
        :key="index"
        class="project__listPictureProject"
        :style="{ order: isDesktop ? item.order : 'unset' }"
      >
        <span class="index">{{ index }}</span>
        <img :src="item.url" :alt="item.name" class="project__picture" />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const { isDesktop } = useDevice()

const projectData = reactive({
  isOpen: false,
  selectProject: {
    name: 'Hills',
    tag: '#webdesign #traniningwork',
    picture: [
      {
        url: '/picture/project/hills/hills-1.webp',
        name: '#webdesign #traniningwork #Hills',
        order: 0,
      },
      {
        url: '/picture/project/hills/hills-2.webp',
        name: '#webdesign #traniningwork #Hills',
        order: 1,
      },
      {
        url: '/picture/project/hills/hills-3.webp',
        name: '#webdesign #traniningwork #Hills',
        order: 3,
      },
      {
        url: '/picture/project/hills/hills-4.webp',
        name: '#webdesign #traniningwork #Hills',
        order: 2,
      },
      {
        url: '/picture/project/hills/hills-5.webp',
        name: '#webdesign #traniningwork #Hills',
        order: 4,
      },
      {
        url: '/picture/project/hills/hills-6.webp',
        name: '#webdesign #traniningwork #Hills',
        order: 5,
      },
      {
        url: '/picture/project/hills/hills-7.webp',
        name: '#webdesign #traniningwork #Hills',
        order: 7,
      },
      {
        url: '/picture/project/hills/hills-8.webp',
        name: '#webdesign #traniningwork #Hills',
        order: 6,
      },
    ],
  },
  options: [
    {
      name: 'Hills',
      tag: '#webdesign #traniningwork',
      picture: [
        {
          url: '/picture/project/hills/hills-1.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 0,
        },
        {
          url: '/picture/project/hills/hills-2.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 1,
        },
        {
          url: '/picture/project/hills/hills-3.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 3,
        },
        {
          url: '/picture/project/hills/hills-4.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 2,
        },
        {
          url: '/picture/project/hills/hills-5.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 4,
        },
        {
          url: '/picture/project/hills/hills-6.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 5,
        },
        {
          url: '/picture/project/hills/hills-7.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 7,
        },
        {
          url: '/picture/project/hills/hills-8.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 6,
        },
      ],
    },
    {
      name: 'Visual Club',
      tag: '#branding #webdesign',
      picture: [
        {
          url: '/picture/project/visualClub/visualClub-1.webp',
          name: '#branding #webdesign #VisualClub',
          order: 1,
        },
        {
          url: '/picture/project/visualClub/visualClub-2.webp',
          name: '#branding #webdesign #VisualClub',
          order: 0,
        },
        {
          url: '/picture/project/visualClub/visualClub-3.webp',
          name: '#branding #webdesign #VisualClub',
          order: 2,
        },
        {
          url: '/picture/project/visualClub/visualClub-4.webp',
          name: '#branding #webdesign #VisualClub',
          order: 3,
        },
        {
          url: '/picture/project/visualClub/visualClub-5.webp',
          name: '#branding #webdesign #VisualClub',
          order: 5,
        },
        {
          url: '/picture/project/visualClub/visualClub-6.webp',
          name: '#branding #webdesign #VisualClub',
          order: 4,
        },
        {
          url: '/picture/project/visualClub/visualClub-7.webp',
          name: '#branding #webdesign #VisualClub',
          order: 6,
        },
      ],
    },
    {
      name: 'MTV',
      tag: '#motiondesign',
      picture: [
        { url: '/picture/project/mtv/mtv-1.webp', name: '#motiondesign #MTV' },
      ],
    },
    {
      name: 'mastenn',
      tag: '#branding #webdesign',
      picture: [
        {
          url: '/picture/project/mastenn/mastenn-1.webp',
          name: '#branding #webdesign #Mastenn',
          order: 0,
        },
        {
          url: '/picture/project/mastenn/mastenn-2.webp',
          name: '#branding #webdesign #Mastenn',
          order: 1,
        },
        {
          url: '/picture/project/mastenn/mastenn-3.webp',
          name: '#branding #webdesign #Mastenn',
          order: 3,
        },
        {
          url: '/picture/project/mastenn/mastenn-4.webp',
          name: '#branding #webdesign #Mastenn',
          order: 2,
        },
        {
          url: '/picture/project/mastenn/mastenn-5.webp',
          name: '#branding #webdesign #Mastenn',
          order: 4,
        },
        {
          url: '/picture/project/mastenn/mastenn-6.webp',
          name: '#branding #webdesign #Mastenn',
          order: 5,
        },
      ],
    },
    {
      name: 'Un Dernier Verre',
      tag: '#editorialdesign',
      picture: [
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-1.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 0,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-2.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 3,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-3.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 1,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-4.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 2,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-5.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 4,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-6.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 5,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-7.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 7,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-8.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 8,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-9.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 9,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-10.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 16,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-11.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 10,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-12.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 11,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-13.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 13,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-14.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 12,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-15.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 14,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-16.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 15,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-17.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 6,
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-18.webp',
          name: '#editorialdesign #Un dernier Verrre',
          order: 17,
        },
      ],
    },
    {
      name: 'Lafineco',
      tag: '#branding #webdesign',
      picture: [
        {
          url: '/picture/project/lafineco/lafineco-1.webp',
          name: '#branding #webdesign',
          order: 0,
        },
        {
          url: '/picture/project/lafineco/lafineco-2.webp',
          name: '#branding #webdesign',
          order: 2,
        },
        {
          url: '/picture/project/lafineco/lafineco-3.webp',
          name: '#branding #webdesign',
          order: 1,
        },
      ],
    },
    {
      name: 'Dalziel',
      tag: '#photography',
      picture: [
        {
          url: '/picture/project/dalziel/dalziel-1.webp',
          name: '#photography #Dalziel',
          order: 0,
        },
        {
          url: '/picture/project/dalziel/dalziel-2.webp',
          name: '#photography #Dalziel',
          order: 1,
        },
        {
          url: '/picture/project/dalziel/dalziel-3.webp',
          name: '#photography #Dalziel',
          order: 3,
        },
        {
          url: '/picture/project/dalziel/dalziel-4.webp',
          name: '#photography #Dalziel',
          order: 2,
        },
        {
          url: '/picture/project/dalziel/dalziel-5.webp',
          name: '#photography #Dalziel',
          order: 5,
        },
        {
          url: '/picture/project/dalziel/dalziel-6.webp',
          name: '#photography #Dalziel',
          order: 4,
        },
        {
          url: '/picture/project/dalziel/dalziel-7.webp',
          name: '#photography #Dalziel',
          order: 6,
        },
        {
          url: '/picture/project/dalziel/dalziel-8.webp',
          name: '#photography #Dalziel',
          order: 7,
        },
      ],
    },
    {
      name: 'IMM',
      tag: '#webdesign #traniningwork',
      picture: [
        {
          url: '/picture/project/imm/imm-1.webp',
          name: '#webdesign #traniningwork #IMM',
          order: 1,
        },
        {
          url: '/picture/project/imm/imm-2.webp',
          name: '#webdesign #traniningwork #IMM',
          order: 0,
        },
        {
          url: '/picture/project/imm/imm-3.webp',
          name: '#webdesign #traniningwork #IMM',
          order: 3,
        },
        {
          url: '/picture/project/imm/imm-4.webp',
          name: '#webdesign #traniningwork #IMM',
          order: 2,
        },
        {
          url: '/picture/project/imm/imm-5.webp',
          name: '#webdesign #traniningwork #IMM',
          order: 4,
        },
      ],
    },
    {
      name: 'Diversion',
      tag: '#editorialdesign',
      picture: [
        {
          url: '/picture/project/diversion/diversion-1.webp',
          name: '#editorialdesign #Diversion',
          order: 0,
        },
        {
          url: '/picture/project/diversion/diversion-2.webp',
          name: '#editorialdesign #Diversion',
          order: 1,
        },
        {
          url: '/picture/project/diversion/diversion-3.webp',
          name: '#editorialdesign #Diversion',
          order: 3,
        },
        {
          url: '/picture/project/diversion/diversion-4.webp',
          name: '#editorialdesign #Diversion',
          order: 4,
        },
        {
          url: '/picture/project/diversion/diversion-5.webp',
          name: '#editorialdesign #Diversion',
          order: 6,
        },
        {
          url: '/picture/project/diversion/diversion-6.webp',
          name: '#editorialdesign #Diversion',
          order: 2,
        },
      ],
    },
    {
      name: 'Colombaix',
      tag: '#photography',
      picture: [
        {
          url: '/picture/project/colombaix/colombaix-1.webp',
          name: '#photography #Colombaix',
          order: 0,
        },
        {
          url: '/picture/project/colombaix/colombaix-2.webp',
          name: '#photography #Colombaix',
          order: 1,
        },
        {
          url: '/picture/project/colombaix/colombaix-3.webp',
          name: '#photography #Colombaix',
          order: 3,
        },
        {
          url: '/picture/project/colombaix/colombaix-4.webp',
          name: '#photography #Colombaix',
          order: 2,
        },
        {
          url: '/picture/project/colombaix/colombaix-5.webp',
          name: '#photography #Colombaix',
          order: 4,
        },
      ],
    },
    {
      name: 'Nom à Jamais Provisoire',
      tag: '#editorialdesign',
      picture: [
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-1.webp',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
          order: 0,
        },
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-2.webp',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
          order: 1,
        },
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-3.webp',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
          order: 2,
        },
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-4.webp',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
          order: 3,
        },
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-5.webp',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
          order: 4,
        },
      ],
    },
    { name: 'Bond', tag: '#appdesign', picture: [{ url: '', name: '' }] },
  ],
})

const toogleDropdown = () => {
  projectData.isOpen = !projectData.isOpen
}

const selectProject = (project: any) => {
  if (project.name !== projectData.selectProject.name) {
    projectData.selectProject = project
  }
  projectData.selectProject = project
  projectData.isOpen = false
}
</script>

<style scoped lang="scss">
.index {
  position: absolute;
  top: 50%;
  left: 50%;
  color: red;
}
.project {
  border-bottom: 1px solid #b9b9b9;
}

.project__blockFixed {
  position: fixed;
  top: 39px;
  right: 0;
  left: 0;
  background-color: $colorLight;
  z-index: 1;
}

.project__blockName {
  display: flex;
  align-items: center;
  margin-left: $gutter * 1.5;
}

.project__icon {
  margin-right: 10px;
  transition: transform 0.4s ease-in-out;

  &--open {
    transform: rotate(180deg);
  }
}

.project__buttonDropdown {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100vw;
  height: 41px;
}

.project__dropdownMenu {
  margin-left: $gutter * 4.5;
  margin-right: $gutter * 2;
}

.project__dropdownItem {
  margin-bottom: $gutter;
  display: flex;
  justify-content: space-between;
}

.project__tag {
  color: #b9b9b9;

  &--gutter {
    margin-right: $gutter * 3;
  }
}

.project__listPictureProject {
  line-height: 0;
  position: relative;
}

.project__picture {
  width: 100vw;
  height: auto;
}

@media screen and (min-width: 1024px) {
  .test {
    order: 0;
  }
  .project__pictureFlexWeb {
    display: flex;
    flex-wrap: wrap;
  }

  .project__listPictureProject {
    width: 50%;
    order: 1;
  }
}

.slide-fade-enter-active {
  transition: all 0.3s ease-in-out;
}

/* .slide-fade-leave-active {
  transition: all 0.2s ease;
}
 */
.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(20px);
  opacity: 0;
}
</style>
composable/useDeviceSize
