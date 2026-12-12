import * as T from '../vendor/three/three.module.min.js';

// Directions of proximal, middle and distal phalanges in each tool's socket.
// Segment lengths come from the skeleton. The grip stays in the same place as
// the wrist rolls, without the flipped distal joints in the retargeted clips.
const tablet = {
  Index:  [[27,2,-9],[25,1,-2],[27,0,3]],
  Middle: [[36,1,-7],[29,0,-1],[27,0,3]],
  Ring:   [[32,-2,-6],[27,-1,-1],[28,0,4]],
  Pinky:  [[22,-3,-9],[17,0,-1],[21,1,4]],
  Thumb:  [[31,6,10],[36,6,15],[31,1,5]]
};
const grips = {
  cinema: {
    Index:  [[17,22,-5],[3,20,-15],[-19,6,-20]],
    Middle: [[32,0,-17],[-1,0,-30],[-23,1,-15]],
    Ring:   [[30,0,-11],[1,0,-27],[-26,1,-12]],
    Pinky:  [[21,0,-10],[6,0,-16],[-10,0,-20]]
  },
  edit: {
    // The animated index still makes the touch. Curl the other digits away
    // from the glass, giving the bent knuckles clearance from the palm.
    Middle: [[-34,5,12],[-9,3,28],[19,0,19]],
    Ring:   [[-28,4,15],[-2,2,27],[23,-1,16]],
    Pinky:  [[-18,2,14],[0,0,17],[19,-1,10]],
    Thumb:  [[-32,6,-7],[-32,15,-5],[-19,21,8]]
  },
  model: {
    Index:  [[25,-7,9],[24,-4,-5],[11,-6,-25]],
    Middle: [[20,0,-30],[29,-1,-1],[17,1,21]],
    Ring:   [[25,0,-21],[2,1,-26],[-24,1,-14]],
    Pinky:  [[17,0,-15],[0,1,-17],[-19,2,-11]]
  },
  mocap: {
    Index:  [[27,0,5],[10,0,-23],[-19,0,-20]],
    Middle: [[36,0,4],[-3,0,-29],[-24,0,-15]],
    Ring:   [[32,0,1],[-3,0,-27],[-25,1,-15]],
    Pinky:  [[22,0,4],[9,0,-14],[-11,0,-19]]
  },
  live: {
    Index:  [[27,3,4],[19,2,-16],[-4,1,-27]],
    Middle: [[36,0,-5],[6,0,-29],[-20,1,-19]],
    Ring:   [[32,0,-4],[9,0,-25],[-18,0,-22]],
    Pinky:  [[23,-2,1],[12,-2,-12],[-3,-1,-22]]
  }
};

export function fingerPoses(root, skeleton) {
  const frames = new Map();
  const socket = new T.Quaternion(), parent = new T.Quaternion(), swing = new T.Quaternion();
  const direction = new T.Vector3(), axis = new T.Vector3();
  function chain(side, joint, guides) {
    const hand = root.getObjectByName('mixamorig'+side+'Hand');
    const grip = root.getObjectByName('Grip_'+joint);
    const fingers = Object.entries(guides).map(([finger, points]) => points.map((point, i) => {
      const bone = root.getObjectByName(hand.name+finger+(i+1));
      // Transport the original bone roll from bind space. A shortest-arc
      // correction from the folded mocap pose would still twist the nail.
      const inverse = node => skeleton.boneInverses[skeleton.bones.indexOf(node)];
      const bind = inverse(bone.parent).clone().multiply(inverse(bone).clone().invert());
      const rest = new T.Quaternion().setFromRotationMatrix(bind.extractRotation(bind));
      return {bone,rest,aim:new T.Vector3(...point).normalize()};
    }));
    return () => {
      grip.getWorldQuaternion(socket);
      hand.getWorldQuaternion(parent).invert().multiply(socket);
      for(const finger of fingers){
        const frame = socket.copy(parent);
        for(const {bone,rest,aim} of finger){
          direction.copy(aim).applyQuaternion(frame);
          axis.set(0,1,0).applyQuaternion(rest);
          bone.quaternion.copy(swing.setFromUnitVectors(axis,direction)).multiply(rest);
          frame.premultiply(swing.copy(bone.quaternion).invert());
        }
      }
    };
  }
  return key => {
    if(!grips[key])return;
    if(!frames.has(key)){
      const right = chain('Right',key,grips[key]);
      const left = key==='edit'||key==='model' ? chain('Left',key==='edit'?'edit':'model_slate',tablet) : null;
      frames.set(key,()=>{right();left?.();});
    }
    frames.get(key)();
  };
}
