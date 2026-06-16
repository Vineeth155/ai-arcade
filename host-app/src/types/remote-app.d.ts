declare module "remote_app/Button" {
  const Button: React.FC<{
    text: string;
    onClick?: () => void;
  }>;
  export default Button;
}

declare module "remote_app/FortuneCookie" {
  const FortuneCookie: React.FC;
  export default FortuneCookie;
}

declare module "remote_app/Homepage" {
  const Homepage: React.FC;
  export default Homepage;
}

declare module "remote_app/ExcuseGenerator" {
  const Homepage: React.FC;
  export default ExcuseGenerator;
}

declare module "remote_app/ExplainLike" {
  const Homepage: React.FC;
  export default ExplainLikePage;
}

declare module "remote_app/ComingSoon" {
  const Homepage: React.FC;
  export default ComingSoon;
}
