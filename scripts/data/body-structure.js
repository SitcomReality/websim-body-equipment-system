export const bodyStructure = {
  id: 'body',
  name: 'Body',
  diameter: 50,
  children: [
    {
      id: 'neck',
      name: 'Neck',
      diameter: 15,
      children: [
        {
          id: 'head',
          name: 'Head',
          diameter: 25,
          children: []
        }
      ]
    },
    {
      id: 'left-arm',
      name: 'Left Arm',
      diameter: 12,
      children: [
        {
          id: 'left-wrist',
          name: 'Left Wrist',
          diameter: 8,
          children: [
            {
              id: 'left-hand',
              name: 'Left Hand',
              diameter: 10,
              children: [
                { id: 'left-thumb', name: 'Left Thumb', diameter: 3, children: [] },
                { id: 'left-index', name: 'Left Index', diameter: 2.5, children: [] },
                { id: 'left-middle', name: 'Left Middle', diameter: 2.7, children: [] },
                { id: 'left-ring', name: 'Left Ring', diameter: 2.6, children: [] },
                { id: 'left-pinky', name: 'Left Pinky', diameter: 2.2, children: [] }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'right-arm',
      name: 'Right Arm',
      diameter: 12,
      children: [
        {
          id: 'right-wrist',
          name: 'Right Wrist',
          diameter: 8,
          children: [
            {
              id: 'right-hand',
              name: 'Right Hand',
              diameter: 10,
              children: [
                { id: 'right-thumb', name: 'Right Thumb', diameter: 3, children: [] },
                { id: 'right-index', name: 'Right Index', diameter: 2.5, children: [] },
                { id: 'right-middle', name: 'Right Middle', diameter: 2.7, children: [] },
                { id: 'right-ring', name: 'Right Ring', diameter: 2.6, children: [] },
                { id: 'right-pinky', name: 'Right Pinky', diameter: 2.2, children: [] }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'left-leg',
      name: 'Left Leg',
      diameter: 18,
      children: [
        {
          id: 'left-ankle',
          name: 'Left Ankle',
          diameter: 10,
          children: [
            {
              id: 'left-foot',
              name: 'Left Foot',
              diameter: 12,
              children: [
                { id: 'left-big-toe', name: 'Left Big Toe', diameter: 3.5, children: [] },
                { id: 'left-toe-2', name: 'Left Toe 2', diameter: 2.8, children: [] },
                { id: 'left-toe-3', name: 'Left Toe 3', diameter: 2.6, children: [] },
                { id: 'left-toe-4', name: 'Left Toe 4', diameter: 2.4, children: [] },
                { id: 'left-little-toe', name: 'Left Little Toe', diameter: 2.2, children: [] }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'right-leg',
      name: 'Right Leg',
      diameter: 18,
      children: [
        {
          id: 'right-ankle',
          name: 'Right Ankle',
          diameter: 10,
          children: [
            {
              id: 'right-foot',
              name: 'Right Foot',
              diameter: 12,
              children: [
                { id: 'right-big-toe', name: 'Right Big Toe', diameter: 3.5, children: [] },
                { id: 'right-toe-2', name: 'Right Toe 2', diameter: 2.8, children: [] },
                { id: 'right-toe-3', name: 'Right Toe 3', diameter: 2.6, children: [] },
                { id: 'right-toe-4', name: 'Right Toe 4', diameter: 2.4, children: [] },
                { id: 'right-little-toe', name: 'Right Little Toe', diameter: 2.2, children: [] }
              ]
            }
          ]
        }
      ]
    }
  ]
};